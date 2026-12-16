import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { generateAllSampleResumes } from './generate-samples.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Ensure all 5 sample PDF resumes exist in assets/sample-resumes/ (skip on read-only Vercel runtime)
const sampleDir = path.join(__dirname, 'assets', 'sample-resumes');
if (
  !process.env.VERCEL &&
  (!fs.existsSync(sampleDir) || fs.readdirSync(sampleDir).filter((f) => f.endsWith('.pdf')).length < 5)
) {
  generateAllSampleResumes();
}

// Parse JSON request bodies (extracted resume text + job description)
app.use(express.json({ limit: '1mb' }));

// Explicitly serve only public frontend files and sample assets (never expose .env or server.js)
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});

app.get('/script.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'script.js'));
});

// Remove markdown code fences if a response wraps JSON
function extractJsonText(rawText) {
  let cleaned = String(rawText || '').trim();
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();
  }
  return cleaned;
}

// Validate and normalize the 7 required fields from Gemini JSON output
function validateAnalysisResult(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('AI response is not a valid JSON object.');
  }

  const requiredFields = [
    'ats_score',
    'matching_skills',
    'missing_skills',
    'strengths',
    'weaknesses',
    'suggestions',
    'summary'
  ];

  for (const field of requiredFields) {
    if (!(field in data)) {
      throw new Error(`AI response is missing required field: "${field}".`);
    }
  }

  const numericScore = Number(data.ats_score);
  if (!Number.isFinite(numericScore)) {
    throw new Error('AI response returned an invalid ATS score.');
  }
  const atsScore = Math.max(0, Math.min(100, Math.round(numericScore)));

  function cleanStringArray(value, fieldName) {
    if (!Array.isArray(value)) {
      throw new Error(`AI response field "${fieldName}" must be an array.`);
    }
    return value
      .map((item) => String(item || '').trim())
      .filter((item) => item.length > 0);
  }

  const summary = String(data.summary || '').trim();
  if (!summary) {
    throw new Error('AI response returned an empty summary.');
  }

  function clampScore(val, maxVal) {
    const num = Number(val);
    if (!Number.isFinite(num)) return 0;
    return Math.max(0, Math.min(maxVal, Math.round(num)));
  }

  let scoreBreakdown = null;
  if (data.score_breakdown && typeof data.score_breakdown === 'object') {
    scoreBreakdown = {
      skills_score: clampScore(data.score_breakdown.skills_score, 40),
      experience_score: clampScore(data.score_breakdown.experience_score, 25),
      education_score: clampScore(data.score_breakdown.education_score, 15),
      keywords_score: clampScore(data.score_breakdown.keywords_score, 20)
    };
  } else {
    // Proportional fallback if model omits score_breakdown
    scoreBreakdown = {
      skills_score: Math.round((atsScore / 100) * 40),
      experience_score: Math.round((atsScore / 100) * 25),
      education_score: Math.round((atsScore / 100) * 15),
      keywords_score: Math.max(0, atsScore - (Math.round((atsScore / 100) * 40) + Math.round((atsScore / 100) * 25) + Math.round((atsScore / 100) * 15)))
    };
  }

  const finalAtsScore = scoreBreakdown
    ? Math.max(
        0,
        Math.min(
          100,
          scoreBreakdown.skills_score +
            scoreBreakdown.experience_score +
            scoreBreakdown.education_score +
            scoreBreakdown.keywords_score
        )
      )
    : atsScore;

  return {
    ats_score: finalAtsScore,
    score_breakdown: scoreBreakdown,
    matching_skills: cleanStringArray(data.matching_skills, 'matching_skills'),
    missing_skills: cleanStringArray(data.missing_skills, 'missing_skills'),
    strengths: cleanStringArray(data.strengths, 'strengths'),
    weaknesses: cleanStringArray(data.weaknesses, 'weaknesses'),
    suggestions: cleanStringArray(data.suggestions, 'suggestions'),
    summary
  };
}

// Build strict system instruction and user prompt for Gemini
const SYSTEM_INSTRUCTION = `
You are an objective, honest ATS (Applicant Tracking System) & Fresher Resume Evaluator.
Compare the provided RESUME TEXT against the exact JOB DESCRIPTION.

STRICT RULES:
1. Base your evaluation ONLY on facts actually written in the RESUME TEXT.
2. NEVER invent qualifications, skills, certifications, projects, or experience not present in the resume.
3. Evaluate these areas thoroughly:
   - Resume relevance to the job
   - Matching technical skills
   - Missing relevant skills required or preferred by the job description
   - Important keyword matching
   - Educational relevance
   - Project and experience relevance
   - Resume strengths
   - Resume weaknesses
   - Practical improvement suggestions tailored to the candidate
4. Calculate "score_breakdown" and "ats_score" using ONLY this exact scoring rubric:
   - skills_score (Skills match): 0 to 40 points
   - experience_score (Experience and projects relevance): 0 to 25 points
   - education_score (Education relevance): 0 to 15 points
   - keywords_score (Keyword relevance): 0 to 20 points
   "ats_score" MUST equal the sum of these four scores (0 to 100).
5. In "summary", clearly explain that this is an estimated compatibility score (not an official company ATS score) and summarize how the resume aligns across skills, projects/experience, education, and keywords.
`.trim();

function buildUserPrompt(resumeText, jobDescription) {
  return `
RESUME TEXT:
"""
${resumeText}
"""

JOB DESCRIPTION:
"""
${jobDescription}
"""

Return ONLY valid JSON with fields: ats_score, score_breakdown, matching_skills, missing_skills, strengths, weaknesses, suggestions, summary.
`.trim();
}

const ANALYSIS_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    ats_score: {
      type: 'integer',
      description: 'Estimated ATS compatibility score out of 100 equal to the sum of score_breakdown.'
    },
    score_breakdown: {
      type: 'object',
      properties: {
        skills_score: { type: 'integer', description: 'Skills match score (0 to 40).' },
        experience_score: { type: 'integer', description: 'Projects and experience relevance score (0 to 25).' },
        education_score: { type: 'integer', description: 'Education relevance score (0 to 15).' },
        keywords_score: { type: 'integer', description: 'Keyword relevance score (0 to 20).' }
      },
      required: ['skills_score', 'experience_score', 'education_score', 'keywords_score']
    },
    matching_skills: {
      type: 'array',
      items: { type: 'string' },
      description: 'Technical and relevant skills present in the resume that match the job description.'
    },
    missing_skills: {
      type: 'array',
      items: { type: 'string' },
      description: 'Relevant skills or keywords requested by the job description that are missing from the resume.'
    },
    strengths: {
      type: 'array',
      items: { type: 'string' },
      description: 'Resume strengths including educational relevance, project/experience relevance, and keyword alignment.'
    },
    weaknesses: {
      type: 'array',
      items: { type: 'string' },
      description: 'Resume weaknesses and gaps relative to the job description.'
    },
    suggestions: {
      type: 'array',
      items: { type: 'string' },
      description: 'Practical, actionable improvement suggestions for the candidate.'
    },
    summary: {
      type: 'string',
      description: 'Concise overall evaluation mentioning that the score is an estimated compatibility score.'
    }
  },
  required: [
    'ats_score',
    'score_breakdown',
    'matching_skills',
    'missing_skills',
    'strengths',
    'weaknesses',
    'suggestions',
    'summary'
  ]
};

// Shared Gemini client factory (reads server-side GEMINI_API_KEY only)
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey === 'your_google_gemini_api_key_here') {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    err.statusCode = 500;
    throw err;
  }

  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' },
      timeout: 60000
    }
  });
}

// POST /api/analyze - Temporarily process resume text and job description without storing anything
app.post('/api/analyze', async (req, res) => {
  try {
    const resumeText = typeof req.body?.resumeText === 'string' ? req.body.resumeText.trim() : '';
    const jobDescription = typeof req.body?.jobDescription === 'string' ? req.body.jobDescription.trim() : '';

    if (!resumeText || resumeText.length < 30) {
      return res.status(400).json({
        error: 'Extracted resume text is empty or too short. Please select a valid text-based PDF resume.'
      });
    }

    if (!jobDescription) {
      return res.status(400).json({
        error: 'Job description cannot be empty. Please paste a job description.'
      });
    }

    const ai = getGeminiClient();

    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      input: buildUserPrompt(resumeText, jobDescription),
      system_instruction: SYSTEM_INSTRUCTION,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: ANALYSIS_RESPONSE_SCHEMA
      }
    });

    const rawAiText = interaction.output_text;
    if (!rawAiText) {
      return res.status(502).json({
        error: 'Gemini returned an empty response. Please try again.'
      });
    }

    let parsedJson;
    try {
      parsedJson = JSON.parse(extractJsonText(rawAiText));
    } catch {
      return res.status(502).json({
        error: 'Gemini returned invalid JSON that could not be parsed. Please try again.'
      });
    }

    let validatedResult;
    try {
      validatedResult = validateAnalysisResult(parsedJson);
    } catch (validationErr) {
      return res.status(502).json({
        error: `AI response validation failed: ${validationErr.message}`
      });
    }

    return res.json(validatedResult);
  } catch (error) {
    console.error('Analysis Error:', error?.message || error);
    const msg = String(error?.message || 'An unexpected server error occurred during analysis.');
    const isConnectivityError =
      /timeout|timed out|enotfound|eai_again|econnrefused|econnreset|etimedout|fetch failed|network|connection/i.test(
        msg
      ) || error?.name === 'APIConnectionError' || error?.name === 'APIConnectionTimeoutError';

    const status = isConnectivityError ? 503 : error?.statusCode || error?.status || 500;
    return res.status(status >= 400 && status < 600 ? status : 500).json({
      error: msg
    });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ResumeCheck AI server running at http://0.0.0.0:${PORT}`);
  });
}

export default app;
