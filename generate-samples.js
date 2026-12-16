import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_DIR = path.join(__dirname, 'assets', 'sample-resumes');

// Replace special Unicode punctuation with standard ASCII for Type1 Helvetica encoding
function sanitizePdfText(text) {
  return String(text || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '- ')
    .replace(/\u20B9/g, 'Rs. ')
    .replace(/[^\x20-\x7E]/g, ' ');
}

// Escape PDF literal string characters
function escapePdfString(text) {
  return sanitizePdfText(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

// Word-wrap a paragraph to fit within the printable A4 width
function wrapText(text, fontSize, maxWidthPts) {
  const clean = sanitizePdfText(text).trim();
  if (!clean) return [''];

  const approxCharWidth = fontSize * 0.54;
  const maxChars = Math.max(20, Math.floor(maxWidthPts / approxCharWidth));
  const words = clean.split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    if (!currentLine) {
      currentLine = word;
    } else if (currentLine.length + 1 + word.length <= maxChars) {
      currentLine += ' ' + word;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

// Build a valid PDF 1.4 buffer from structured resume blocks
function createResumePdfBuffer(blocks) {
  const PAGE_WIDTH = 595;
  const PAGE_HEIGHT = 842;
  const MARGIN_X = 48;
  const TOP_Y = 792;
  const MIN_Y = 52;
  const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

  const pageStreams = [];
  let currentOps = [];
  let y = TOP_Y;

  function flushPage() {
    pageStreams.push(currentOps.join('\n'));
    currentOps = [];
    y = TOP_Y;
  }

  for (const block of blocks) {
    const fontSize = block.size || 10;
    const fontTag = block.bold ? '/F2' : '/F1';
    const lineHeight = Math.round(fontSize * 1.45);
    const wrappedLines = wrapText(block.text, fontSize, CONTENT_WIDTH);

    for (const line of wrappedLines) {
      if (y < MIN_Y) {
        flushPage();
      }
      const escaped = escapePdfString(line);
      currentOps.push(`BT ${fontTag} ${fontSize} Tf 1 0 0 1 ${MARGIN_X} ${y} Tm (${escaped}) Tj ET`);
      y -= lineHeight;
    }

    if (block.dividerAfter) {
      if (y < MIN_Y + 10) {
        flushPage();
      }
      const lineY = y + 4;
      currentOps.push(`0.75 w 0.65 0.65 0.65 RG ${MARGIN_X} ${lineY} m ${PAGE_WIDTH - MARGIN_X} ${lineY} l S 0 0 0 RG`);
      y -= 8;
    }

    if (block.spaceAfter) {
      y -= block.spaceAfter;
    }
  }

  if (currentOps.length > 0 || pageStreams.length === 0) {
    pageStreams.push(currentOps.join('\n'));
  }

  // Assemble PDF objects and calculate exact byte offsets for xref table
  const chunks = [];
  let byteOffset = 0;
  const objectOffsets = {};

  function appendChunk(str) {
    const buf = Buffer.from(str, 'latin1');
    chunks.push(buf);
    byteOffset += buf.length;
  }

  function writeObject(objNum, body) {
    objectOffsets[objNum] = byteOffset;
    appendChunk(`${objNum} 0 obj\n${body}\nendobj\n`);
  }

  appendChunk('%PDF-1.4\n');

  const pageCount = pageStreams.length;
  const pageObjNums = [];
  for (let i = 0; i < pageCount; i++) {
    pageObjNums.push(5 + i * 2);
  }

  // 1: Catalog, 2: Pages, 3: Helvetica, 4: Helvetica-Bold
  writeObject(1, '<< /Type /Catalog /Pages 2 0 R >>');
  writeObject(2, `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pageCount} >>`);
  writeObject(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  writeObject(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

  // Write each Page object and its Content stream
  for (let i = 0; i < pageCount; i++) {
    const pageObjNum = 5 + i * 2;
    const contentObjNum = 6 + i * 2;
    const streamStr = pageStreams[i];
    const streamLen = Buffer.byteLength(streamStr, 'latin1');

    writeObject(
      pageObjNum,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjNum} 0 R >>`
    );
    writeObject(
      contentObjNum,
      `<< /Length ${streamLen} >>\nstream\n${streamStr}\nendstream`
    );
  }

  const totalObjects = 4 + pageCount * 2;
  const xrefOffset = byteOffset;

  appendChunk(`xref\n0 ${totalObjects + 1}\n`);
  appendChunk('0000000000 65535 f \n');

  for (let i = 1; i <= totalObjects; i++) {
    const padded = String(objectOffsets[i]).padStart(10, '0');
    appendChunk(`${padded} 00000 n \n`);
  }

  appendChunk(`trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  return Buffer.concat(chunks);
}

// 5 Complete, Realistic Fictional Sample Resumes
const SAMPLE_RESUMES = [
  {
    filename: '1_BCA_Fresher_Web_Developer.pdf',
    blocks: [
      { text: 'S PATIL', size: 16, bold: true, spaceAfter: 2 },
      { text: 'Fresher Web Developer | BCA Final Year', size: 11, bold: true, spaceAfter: 4 },
      { text: 'Email: s.patil.dev@example.com | Phone: +91 98201 44510 | Location: Pune, Maharashtra', size: 9.5 },
      { text: 'GitHub: github.com/spatil-web | LinkedIn: linkedin.com/in/spatil-bca', size: 9.5, dividerAfter: true, spaceAfter: 6 },

      { text: 'CAREER OBJECTIVE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Motivated BCA fresher with strong fundamentals in HTML5, CSS3, JavaScript, and responsive web design. Seeking an entry-level Web Developer role to build clean, accessible, and user-friendly web applications while learning modern full-stack practices.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'EDUCATIONAL QUALIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Bachelor of Computer Applications (BCA) - Savitribai Phule Pune University (2023 - 2026) | CGPA: 8.4 / 10', size: 10 },
      { text: '- Higher Secondary Certificate (12th Commerce with IT) - Modern Junior College, Pune (2023) | 84%', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'TECHNICAL SKILLS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Frontend: HTML5, CSS3, Flexbox, CSS Grid, Vanilla JavaScript (ES6+), Bootstrap 5, Responsive Web Design', size: 10 },
      { text: '- Backend & Database Basics: Node.js, Express.js, REST APIs, MySQL, JSON', size: 10 },
      { text: '- Tools: Git, GitHub, VS Code, Chrome DevTools, Postman', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'PROJECTS', size: 11, bold: true, spaceAfter: 2 },
      { text: '1. CampusConnect - College Event & Notice Portal (HTML, CSS, JavaScript, Node.js)', size: 10, bold: true },
      { text: '   Built a responsive web portal for students to browse campus events, filter announcements by department, and register online using REST API endpoints.', size: 10, spaceAfter: 3 },
      { text: '2. ShopEase - Responsive E-Commerce Storefront UI (HTML5, CSS3, JavaScript)', size: 10, bold: true },
      { text: '   Developed a product catalog page with category filtering, search bar, shopping cart state in localStorage, and mobile-first layout.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'INTERNSHIP EXPERIENCE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Web Development Intern - PixelCraft Digital Solutions, Pune (May 2025 - July 2025)', size: 10, bold: true },
      { text: '- Converted 6 Figma landing page wireframes into responsive HTML/CSS/JS templates.', size: 10 },
      { text: '- Fixed cross-browser CSS layout bugs and improved mobile page responsiveness.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'CERTIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Responsive Web Design Certification - freeCodeCamp (2025)', size: 10 },
      { text: '- JavaScript Algorithms and Data Structures - freeCodeCamp (2025)', size: 10 }
    ]
  },
  {
    filename: '2_CS_Student_Java_Developer.pdf',
    blocks: [
      { text: 'V MALI', size: 16, bold: true, spaceAfter: 2 },
      { text: 'Fresher Java Developer | B.Sc. Computer Science', size: 11, bold: true, spaceAfter: 4 },
      { text: 'Email: v.mali.cs@example.com | Phone: +91 98452 77109 | Location: Bengaluru, Karnataka', size: 9.5 },
      { text: 'GitHub: github.com/vmali-java | LinkedIn: linkedin.com/in/vmali-cs', size: 9.5, dividerAfter: true, spaceAfter: 6 },

      { text: 'CAREER OBJECTIVE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Final-year B.Sc. Computer Science student with solid knowledge of Core Java, Object-Oriented Programming, Data Structures, and SQL. Looking for a Junior Java Developer or Software Engineer Trainee opportunity to contribute to reliable backend services.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'EDUCATIONAL QUALIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- B.Sc. in Computer Science - Bengaluru City University (2023 - 2026) | CGPA: 8.8 / 10', size: 10 },
      { text: '- 12th Standard (PCM with Computer Science) - National Public School (2023) | 89%', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'TECHNICAL SKILLS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Languages: Core Java (Java 17), SQL, Basic HTML/CSS', size: 10 },
      { text: '- Java Ecosystem: OOP, Collections Framework, Exception Handling, JDBC, Servlets, Spring Boot (Basics), Maven', size: 10 },
      { text: '- Databases & Tools: MySQL, PostgreSQL, IntelliJ IDEA, Eclipse, Git, Postman, JUnit (Basics)', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'PROJECTS', size: 11, bold: true, spaceAfter: 2 },
      { text: '1. Library Management System (Java, JDBC, MySQL, Swing)', size: 10, bold: true },
      { text: '   Designed a desktop application supporting book inventory CRUD operations, student issue/return tracking, and automated late-fee calculation using normalized MySQL tables.', size: 10, spaceAfter: 3 },
      { text: '2. Student Attendance & Grade REST API (Java, Spring Boot, MySQL)', size: 10, bold: true },
      { text: '   Implemented RESTful endpoints for managing student records, attendance logs, and semester GPA summaries with input validation.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'INTERNSHIP / TRAINING', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Java Backend Trainee - CodeBridge Academy & Labs (Jan 2026 - Mar 2026)', size: 10, bold: true },
      { text: '- Completed 120 hours of hands-on backend development using Java, JDBC, and Spring Boot.', size: 10 },
      { text: '- Practiced writing SQL joins, stored queries, and unit test cases with JUnit.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'CERTIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Java (Basic) & Problem Solving Certificate - HackerRank (2025)', size: 10 },
      { text: '- Relational Databases and SQL Fundamentals - Coursera (2025)', size: 10 }
    ]
  },
  {
    filename: '3_BCA_Graduate_Python_Developer.pdf',
    blocks: [
      { text: 'R DESHMUKH', size: 16, bold: true, spaceAfter: 2 },
      { text: 'Fresher Python Developer | BCA Graduate', size: 11, bold: true, spaceAfter: 4 },
      { text: 'Email: r.deshmukh.py@example.com | Phone: +91 97118 33290 | Location: Noida, Uttar Pradesh', size: 9.5 },
      { text: 'GitHub: github.com/rdeshmukh-py | LinkedIn: linkedin.com/in/rdeshmukh-python', size: 9.5, dividerAfter: true, spaceAfter: 6 },

      { text: 'CAREER OBJECTIVE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Recent BCA graduate passionate about Python programming, backend web development with Flask/Django, and task automation. Seeking a Junior Python Developer position to build clean APIs, database-driven web apps, and automation scripts.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'EDUCATIONAL QUALIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Bachelor of Computer Applications (BCA) - Amity University, Noida (2022 - 2025) | 81.5%', size: 10 },
      { text: '- Senior Secondary (12th CBSE) - Delhi Public School, Noida (2022) | 86%', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'TECHNICAL SKILLS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Programming: Python 3, Object-Oriented Python, SQL, HTML5, CSS3, Basic JavaScript', size: 10 },
      { text: '- Frameworks & Libraries: Flask, Django (Basics), Requests, BeautifulSoup, Pandas (Basics)', size: 10 },
      { text: '- Databases & Tools: SQLite, MySQL, Git, GitHub, VS Code, Linux CLI', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'PROJECTS', size: 11, bold: true, spaceAfter: 2 },
      { text: '1. Personal Expense Tracker Web App (Python, Flask, SQLite, HTML/CSS)', size: 10, bold: true },
      { text: '   Built a web app allowing users to log daily expenses, categorize spending, and view monthly budget summaries stored in SQLite.', size: 10, spaceAfter: 3 },
      { text: '2. Automated File Organizer & Report CLI Tool (Python, os, shutil, csv)', size: 10, bold: true },
      { text: '   Created a Python automation script that categorizes downloaded files by extension and generates a CSV summary log.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'INTERNSHIP EXPERIENCE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Python Development Intern - TechSpark Automation Pvt. Ltd. (Jun 2025 - Aug 2025)', size: 10, bold: true },
      { text: '- Wrote Python utility scripts to parse CSV logs and validate customer contact records.', size: 10 },
      { text: '- Assisted senior developers in testing Flask REST routes and fixing minor database bugs.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'CERTIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Python for Everybody Specialization - University of Michigan (Coursera, 2024)', size: 10 },
      { text: '- SQL for Data Science and Backend - Udemy (2025)', size: 10 }
    ]
  },
  {
    filename: '4_Fresher_Data_Analyst.pdf',
    blocks: [
      { text: 'P KULKARNI', size: 16, bold: true, spaceAfter: 2 },
      { text: 'Fresher Data Analyst | BCA Final Year', size: 11, bold: true, spaceAfter: 4 },
      { text: 'Email: p.kulkarni.data@example.com | Phone: +91 98904 61238 | Location: Hyderabad, Telangana', size: 9.5 },
      { text: 'GitHub: github.com/pkulkarni-data | LinkedIn: linkedin.com/in/pkulkarni-da', size: 9.5, dividerAfter: true, spaceAfter: 6 },

      { text: 'CAREER OBJECTIVE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Analytical BCA fresher skilled in Microsoft Excel, SQL, Python (Pandas & Matplotlib), and Power BI. Eager to start my career as a Junior Data Analyst to clean datasets, uncover business trends, and build actionable dashboards.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'EDUCATIONAL QUALIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Bachelor of Computer Applications (BCA) - Osmania University (2023 - 2026) | CGPA: 8.6 / 10', size: 10 },
      { text: '- 12th Standard (Mathematics & Statistics) - Narayana Junior College (2023) | 90%', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'TECHNICAL SKILLS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Data & Spreadsheets: Microsoft Excel (Pivot Tables, VLOOKUP, XLOOKUP, Power Query), Google Sheets', size: 10 },
      { text: '- Databases & Programming: SQL (Joins, Aggregations, Subqueries, CTEs), Python (Pandas, NumPy, Matplotlib)', size: 10 },
      { text: '- BI & Visualization: Microsoft Power BI (DAX Basics, Interactive Dashboards), Tableau (Basics)', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'PROJECTS', size: 11, bold: true, spaceAfter: 2 },
      { text: '1. Retail Superstore Sales & Profit Dashboard (Power BI, Excel, SQL)', size: 10, bold: true },
      { text: '   Cleaned 9,800+ rows of retail order data in Excel, ran SQL queries to find top-performing categories, and created an interactive Power BI dashboard tracking regional profit margins.', size: 10, spaceAfter: 3 },
      { text: '2. Student Placement & Salary Exploratory Analysis (Python, Pandas, Matplotlib)', size: 10, bold: true },
      { text: '   Performed exploratory data analysis (EDA) on campus placement datasets to identify skill correlations and visualize department-wise placement rates.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'INTERNSHIP / EXPERIENCE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Data Analytics Virtual Intern - FinEdge Insights (Oct 2025 - Nov 2025)', size: 10, bold: true },
      { text: '- Built weekly Excel summary reports and cleaned missing/duplicate entries across sample KPI sheets.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'CERTIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Google Data Analytics Professional Certificate - Coursera (2025)', size: 10 },
      { text: '- SQL Intermediate Certificate - HackerRank (2025)', size: 10 }
    ]
  },
  {
    filename: '5_Fresher_UI_UX_Designer.pdf',
    blocks: [
      { text: 'A JADHAV', size: 16, bold: true, spaceAfter: 2 },
      { text: 'Fresher UI/UX Designer | BCA Final Year', size: 11, bold: true, spaceAfter: 4 },
      { text: 'Email: a.jadhav.ux@example.com | Phone: +91 98195 20487 | Location: Mumbai, Maharashtra', size: 9.5 },
      { text: 'Portfolio: behance.net/ajadhav-ux | LinkedIn: linkedin.com/in/ajadhav-uiux', size: 9.5, dividerAfter: true, spaceAfter: 6 },

      { text: 'CAREER OBJECTIVE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'Creative fresher trained in user-centered design, wireframing, interactive prototyping, and usability testing. Looking for an entry-level UI/UX Designer role to craft intuitive mobile and web interfaces grounded in user research.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'EDUCATIONAL QUALIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Bachelor of Computer Applications (BCA) - Mumbai University (2023 - 2026) | CGPA: 8.2 / 10', size: 10 },
      { text: '- 12th Standard - Jai Hind Junior College, Mumbai (2023) | 85%', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'TECHNICAL & DESIGN SKILLS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Design Tools: Figma (Auto Layout, Components, Design Systems), Adobe XD, FigJam, Canva', size: 10 },
      { text: '- UX Methods: User Research, Personas, User Flows, Information Architecture, Low/High-Fidelity Wireframing, Interactive Prototyping, Usability Testing', size: 10 },
      { text: '- Frontend Handoff: HTML5, CSS3, Responsive Grid Systems, Accessibility (WCAG Color Contrast)', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'UI/UX CASE STUDIES & PROJECTS', size: 11, bold: true, spaceAfter: 2 },
      { text: '1. QuickBite - Food Delivery App UX Redesign (Figma, User Interviews)', size: 10, bold: true },
      { text: '   Conducted usability tests with 8 college students, identified checkout friction, and redesigned the cart and delivery tracking flow, reducing clicks-to-order by 30%.', size: 10, spaceAfter: 3 },
      { text: '2. FitTrack - Habit & Workout Tracker Mobile UI (Figma, Design System)', size: 10, bold: true },
      { text: '   Designed a 20-screen iOS/Android prototype with reusable UI components, typography scale, and WCAG-compliant contrast ratios.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'INTERNSHIP EXPERIENCE', size: 11, bold: true, spaceAfter: 2 },
      { text: 'UI/UX Design Intern - StudioNine Interactive, Mumbai (May 2025 - Jun 2025)', size: 10, bold: true },
      { text: '- Created wireframes and clickable Figma prototypes for two client SaaS dashboard screens.', size: 10 },
      { text: '- Collaborated with frontend developers to verify spacing, icons, and responsive breakpoints.', size: 10, dividerAfter: true, spaceAfter: 6 },

      { text: 'CERTIFICATIONS', size: 11, bold: true, spaceAfter: 2 },
      { text: '- Google UX Design Professional Certificate - Coursera (2025)', size: 10 },
      { text: '- Figma UI Design Essentials - Udemy (2024)', size: 10 }
    ]
  }
];

export function generateAllSampleResumes() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  for (const resume of SAMPLE_RESUMES) {
    const filePath = path.join(OUTPUT_DIR, resume.filename);
    const pdfBuffer = createResumePdfBuffer(resume.blocks);
    fs.writeFileSync(filePath, pdfBuffer);
  }

  console.log(`Generated ${SAMPLE_RESUMES.length} sample PDF resumes in assets/sample-resumes/`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  generateAllSampleResumes();
}
