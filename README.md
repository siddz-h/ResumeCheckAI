# ResumeCheck AI — AI-Powered Resume Analyzer & ATS Checker

A lightweight web application built for college students and freshers to evaluate their resumes against target job descriptions using an estimated **100-point ATS compatibility rubric**, combining instant client-side analysis with **Google Gemini AI**.

---

## Project Details

- **Project Title:** ResumeCheck AI
- **Author:** Siddhesh Hote
- **Course:** TY BCA (Semester 5) — College Project
- **College:** Saraswati Mahavidyalay

---

## Key Features

- **3 Resume Input Modes:** Choose from 5 built-in fresher sample resumes, upload your own PDF (max 5 MB), or fill out a structured resume form.
- **PDF.js Client-Side Extraction & Preview:** Extracts text and renders multi-page PDF previews directly in the browser without saving files on a server.
- **15 Job Presets + Custom JD:** Test against ready-made fresher job descriptions (Google, Amazon AWS, Infosys, TCS, Microsoft, etc.) or paste any custom job description.
- **Transparent 100-Point ATS Rubric:**
  - **Skills Match:** 40 pts
  - **Projects & Experience Relevance:** 25 pts
  - **Education Relevance:** 15 pts
  - **Keyword Match:** 20 pts
- **Hybrid Offline + Gemini AI Analysis:** Displays an instant offline rule-based score first and enhances the breakdown with Gemini AI (`gemini-3.5-flash-lite`), falling back gracefully if offline.
- **Downloadable PDF Report:** Exports a clean A4 ATS evaluation report directly from the browser.
- **5 Color Themes:** Click-to-cycle theme switcher (*Sunset Orange*, *Royal Cobalt*, *Emerald Teal*, *Royal Plum*, *Cyber Neon*) saved in `localStorage`.
- **Zero-Storage Privacy:** Resumes are processed temporarily in memory and never stored in any database.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript, PDF.js (`v3.11.174`)
- **Backend:** Node.js, Express.js (`server.js`)
- **AI Integration:** Google Gemini API (`@google/genai`)
- **Deployment:** GitHub & Vercel (`vercel.json`, `api/index.js`)

---

## Quick Setup (Local)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variable:**
   Create a `.env` file in the root directory (see `.env.example`):
   ```env
   GEMINI_API_KEY="your_google_gemini_api_key"
   ```

3. **Run the application:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## Disclaimer

This tool provides an **estimated ATS compatibility score** for educational guidance and resume practice only. Actual results vary across different employers' proprietary Applicant Tracking Systems.
