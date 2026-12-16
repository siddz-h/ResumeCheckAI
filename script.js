// Configure PDF.js worker if library loaded
if (typeof pdfjsLib !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

// Built-in 5 Sample Resume Definitions
const SAMPLE_RESUMES = [
  {
    id: 'sample-1',
    title: 'Fresher Web Developer (BCA)',
    candidateName: 'S Patil',
    skillsSummary: 'HTML5, CSS3, JavaScript, Bootstrap, Node.js Basics, Git',
    filePath: 'assets/sample-resumes/1_BCA_Fresher_Web_Developer.pdf'
  },
  {
    id: 'sample-2',
    title: 'Fresher Java Developer (B.Sc. CS)',
    candidateName: 'V Mali',
    skillsSummary: 'Core Java, OOP, JDBC, Spring Boot Basics, MySQL, JUnit',
    filePath: 'assets/sample-resumes/2_CS_Student_Java_Developer.pdf'
  },
  {
    id: 'sample-3',
    title: 'Fresher Python Developer (BCA)',
    candidateName: 'R Deshmukh',
    skillsSummary: 'Python 3, Flask, Django Basics, SQLite, MySQL, Automation',
    filePath: 'assets/sample-resumes/3_BCA_Graduate_Python_Developer.pdf'
  },
  {
    id: 'sample-4',
    title: 'Fresher Data Analyst (BCA)',
    candidateName: 'P Kulkarni',
    skillsSummary: 'Excel, SQL, Python (Pandas, Matplotlib), Power BI, Tableau',
    filePath: 'assets/sample-resumes/4_Fresher_Data_Analyst.pdf'
  },
  {
    id: 'sample-5',
    title: 'Fresher UI/UX Designer (BCA)',
    candidateName: 'A Jadhav',
    skillsSummary: 'Figma, Wireframing, Prototyping, User Research, HTML/CSS',
    filePath: 'assets/sample-resumes/5_Fresher_UI_UX_Designer.pdf'
  }
];

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

// Built-in Selectable Job Description Presets (No typing required)
const JOB_PRESETS = [
  {
    id: 'jd-google-aiml',
    title: '1. AI / ML Engineer at Google',
    subtitle: 'Python, TensorFlow/PyTorch, ML, NLP, Data Structures',
    description: `Role: Junior AI / Machine Learning Engineer
Company: Google
Location: Bengaluru / Hyderabad

Job Responsibilities:
- Build, train, and evaluate machine learning and deep learning models for real-world user products.
- Preprocess large structured and unstructured datasets using Python, Pandas, and NumPy.
- Collaborate with software engineers to deploy ML inference APIs and monitor model performance.

Required Qualifications & Skills:
- Bachelor's degree in Computer Science, BCA, B.Tech, or related field.
- Strong programming skills in Python and solid foundation in Data Structures & Algorithms.
- Hands-on experience with Machine Learning frameworks such as TensorFlow, PyTorch, or Scikit-learn.
- Familiarity with SQL, REST APIs, Git, and basic linear algebra / statistics.`
  },
  {
    id: 'jd-amazon-cloud',
    title: '2. Cloud Engineer at Amazon (AWS)',
    subtitle: 'AWS, Linux, Networking, Docker, Python/Bash, Git',
    description: `Role: Cloud Support & Infrastructure Associate
Company: Amazon (AWS)
Location: Hyderabad / Bengaluru

Job Responsibilities:
- Deploy, monitor, and troubleshoot cloud infrastructure and web services hosted on AWS.
- Automate routine server maintenance and deployment workflows using scripting and CI/CD tools.
- Assist in configuring cloud networking, access policies, and database backups securely.

Required Qualifications & Skills:
- Bachelor's degree in Computer Applications (BCA) or Computer Science.
- Foundational knowledge of AWS core services (EC2, S3, IAM, RDS, VPC).
- Understanding of Linux/Unix command line, TCP/IP networking, DNS, and HTTP.
- Scripting experience in Python or Bash, plus familiarity with Docker and Git.`
  },
  {
    id: 'jd-web-dev',
    title: '3. Frontend Web Developer at Infosys',
    subtitle: 'HTML5, CSS3, JavaScript, Responsive Design, REST APIs, Git',
    description: `Role: Junior Frontend Web Developer
Company: Infosys
Location: Pune / Bengaluru

Job Responsibilities:
- Build responsive, accessible user interfaces using HTML5, CSS3, and modern JavaScript (ES6+).
- Integrate frontend web pages with backend REST APIs and JSON data.
- Debug cross-browser layout issues and maintain clean code using Git and GitHub.

Required Qualifications & Skills:
- BCA / B.Sc. CS / B.Tech fresher with strong portfolio projects.
- Proficiency in HTML5, CSS3 (Flexbox, Grid), JavaScript, and responsive web design.
- Basic familiarity with Node.js, Bootstrap, or React is a plus.`
  },
  {
    id: 'jd-java-dev',
    title: '4. Java Backend Developer at TCS',
    subtitle: 'Core Java, OOP, JDBC, Spring Boot, SQL/MySQL, Git',
    description: `Role: Junior Java Developer
Company: Tata Consultancy Services (TCS)
Location: Bengaluru / Chennai

Job Responsibilities:
- Develop and maintain backend application modules and RESTful services using Java and Spring Boot.
- Write clean SQL queries, design normalized database tables, and integrate applications with MySQL/PostgreSQL using JDBC or JPA.
- Perform unit testing and bug fixing in collaboration with senior engineers.

Required Qualifications & Skills:
- B.Sc. Computer Science / BCA graduate or final-year student.
- Strong command of Core Java, Object-Oriented Programming (OOP), Collections, and Exception Handling.
- Familiarity with Spring Boot, MySQL, Maven, Git, and Postman.`
  },
  {
    id: 'jd-python-dev',
    title: '5. Python Developer at Zoho',
    subtitle: 'Python 3, Flask/Django, SQL, REST APIs, Automation',
    description: `Role: Junior Python Backend Developer
Company: Zoho Corporation
Location: Chennai / Noida

Job Responsibilities:
- Build scalable backend web applications and REST APIs using Python with Flask or Django.
- Write automation scripts for data processing, file handling, and CSV/JSON reporting.
- Design and query relational databases (SQLite, MySQL, PostgreSQL).

Required Qualifications & Skills:
- BCA / Computer Science graduate with hands-on Python projects.
- Strong understanding of Python 3, OOP concepts, SQL, HTML5, CSS3, and Git.
- Experience with Flask or Django and Linux CLI is preferred.`
  },
  {
    id: 'jd-data-analyst',
    title: '6. Junior Data Analyst at Flipkart',
    subtitle: 'Excel, SQL, Python (Pandas), Power BI / Tableau',
    description: `Role: Junior Data Analyst
Company: Flipkart
Location: Bengaluru / Hyderabad

Job Responsibilities:
- Extract, clean, and transform sales and customer datasets using SQL, Excel, and Python (Pandas).
- Build interactive KPI dashboards and visual reports in Power BI or Tableau.
- Identify business trends, anomalies, and actionable insights for operations teams.

Required Qualifications & Skills:
- BCA / B.Sc. / Analytics fresher with demonstrated data analysis projects.
- Strong skills in Microsoft Excel (Pivot Tables, XLOOKUP/VLOOKUP), SQL (Joins, Aggregations, CTEs), and Power BI.
- Basic knowledge of Python (Pandas, NumPy, Matplotlib) and statistics.`
  },
  {
    id: 'jd-uiux-designer',
    title: '7. UI/UX Designer at Swiggy',
    subtitle: 'Figma, Wireframing, Prototyping, User Research, HTML/CSS',
    description: `Role: Associate UI/UX Designer
Company: Swiggy
Location: Mumbai / Bengaluru

Job Responsibilities:
- Conduct user research, create user flows, and design low- and high-fidelity wireframes for mobile and web apps.
- Build interactive prototypes and reusable component design systems in Figma.
- Collaborate with frontend developers for smooth design handoff and WCAG accessibility compliance.

Required Qualifications & Skills:
- Fresher with a UI/UX case study portfolio.
- Proficiency in Figma (Auto Layout, Components), wireframing, prototyping, and usability testing.
- Understanding of responsive grid systems and basic HTML5/CSS3.`
  },
  {
    id: 'jd-mern-fullstack',
    title: '8. Full Stack Developer (MERN) at Razorpay',
    subtitle: 'MongoDB, Express.js, React, Node.js, REST APIs, Git',
    description: `Role: Junior Full Stack Developer (MERN)
Company: Razorpay
Location: Bengaluru

Job Responsibilities:
- Build end-to-end web features using React on the frontend and Node.js with Express.js on the backend.
- Design MongoDB schemas and RESTful APIs with proper input validation and error handling.
- Collaborate in code reviews and use Git/GitHub for version control.

Required Qualifications & Skills:
- BCA / B.Tech / Computer Science fresher with full-stack projects.
- Solid skills in JavaScript (ES6+), HTML5, CSS3, React, Node.js, Express.js, and MongoDB or SQL.`
  },
  {
    id: 'jd-microsoft-swe',
    title: '9. Software Engineer (React & Node.js) at Microsoft',
    subtitle: 'JavaScript, TypeScript, React, Node.js, Data Structures, Git',
    description: `Role: Software Engineer – University Graduate
Company: Microsoft
Location: Hyderabad / Bengaluru

Job Responsibilities:
- Design, implement, and test modular frontend and backend web components.
- Write clean, maintainable JavaScript/TypeScript code and integrate scalable REST APIs.
- Participate in debugging, performance tuning, and agile team sprints.

Required Qualifications & Skills:
- Bachelor's degree in Computer Science, BCA, or related technical field.
- Strong problem-solving and Data Structures & Algorithms fundamentals.
- Experience with HTML5, CSS3, JavaScript, React, Node.js, and Git.`
  },
  {
    id: 'jd-paytm-android',
    title: '10. Android App Developer at Paytm',
    subtitle: 'Java / Kotlin, Android Studio, XML, REST APIs, SQLite/Firebase',
    description: `Role: Junior Android Developer
Company: Paytm
Location: Noida / Bengaluru

Job Responsibilities:
- Develop and maintain responsive Android mobile screens using Kotlin or Java and Android Studio.
- Integrate backend REST APIs, JSON parsing, and local data storage (SQLite / Room).
- Test app performance and fix UI bugs across different Android screen sizes.

Required Qualifications & Skills:
- BCA / B.Sc. CS / B.Tech fresher with Android app projects.
- Strong knowledge of Core Java or Kotlin, OOP concepts, Android SDK, XML layouts, and Git.`
  },
  {
    id: 'jd-wipro-qa',
    title: '11. QA & Software Testing Engineer at Wipro',
    subtitle: 'Manual Testing, Selenium, Java/Python, SQL, Test Cases, JIRA',
    description: `Role: Junior QA & Software Test Engineer
Company: Wipro
Location: Pune / Chennai / Bengaluru

Job Responsibilities:
- Write detailed test plans, test cases, and bug reports for web and mobile applications.
- Perform functional, regression, and API testing using Postman and SQL queries.
- Automate repetitive browser test scenarios using Selenium WebDriver with Java or Python.

Required Qualifications & Skills:
- BCA / B.Sc. Computer Science fresher.
- Understanding of SDLC, STLC, manual testing concepts, SQL basics, and basic Java or Python.`
  },
  {
    id: 'jd-cybersecurity',
    title: '12. Cybersecurity Analyst (SOC) at Palo Alto Networks',
    subtitle: 'Networking, TCP/IP, Linux, Security Fundamentals, SIEM, Python',
    description: `Role: Junior Cybersecurity / SOC Analyst
Company: Palo Alto Networks
Location: Bengaluru

Job Responsibilities:
- Monitor security alerts, inspect network logs, and triage potential phishing or intrusion incidents.
- Assist in vulnerability scanning, firewall rule reviews, and incident documentation.
- Write small Python or Bash scripts to automate log parsing.

Required Qualifications & Skills:
- BCA / Computer Science graduate interested in network and application security.
- Solid grasp of TCP/IP networking, DNS, HTTP/HTTPS, Linux CLI, and OWASP Top 10 basics.`
  },
  {
    id: 'jd-accenture-devops',
    title: '13. DevOps Engineer at Accenture',
    subtitle: 'Linux, Docker, Git, CI/CD, Jenkins/GitHub Actions, Cloud Basics',
    description: `Role: Associate DevOps Engineer
Company: Accenture
Location: Mumbai / Pune / Hyderabad

Job Responsibilities:
- Maintain CI/CD build pipelines and automate deployment workflows using GitHub Actions or Jenkins.
- Containerize web applications with Docker and manage Linux server configurations.
- Monitor application uptime, logs, and cloud resource usage.

Required Qualifications & Skills:
- BCA / B.Sc. CS / B.Tech fresher.
- Hands-on familiarity with Linux commands, Git, Docker, YAML, Bash/Python scripting, and AWS or Azure basics.`
  },
  {
    id: 'jd-oracle-sql',
    title: '14. SQL & Database Developer at Oracle',
    subtitle: 'SQL, MySQL/PostgreSQL/Oracle DB, Joins, Normalization, PL/SQL',
    description: `Role: Junior SQL & Database Developer
Company: Oracle
Location: Bengaluru / Hyderabad

Job Responsibilities:
- Design normalized relational database schemas, tables, views, and indexes.
- Write complex SQL queries (joins, subqueries, CTEs, aggregations) and stored procedures.
- Optimize query performance and ensure data integrity across backend applications.

Required Qualifications & Skills:
- BCA / B.Sc. Computer Science graduate.
- Strong proficiency in SQL, RDBMS concepts, MySQL or PostgreSQL, and basic programming in Java or Python.`
  },
  {
    id: 'jd-ibm-support',
    title: '15. Technical Support Engineer at IBM',
    subtitle: 'Troubleshooting, Linux/Windows, SQL, Networking, APIs, Communication',
    description: `Role: Associate Technical Support Engineer
Company: IBM
Location: Bengaluru / Pune

Job Responsibilities:
- Troubleshoot customer software, database, and web application issues efficiently.
- Reproduce reported bugs, inspect application logs, and escalate code defects to engineering teams.
- Document solutions in knowledge base articles and guide users clearly.

Required Qualifications & Skills:
- BCA / Computer Science fresher with strong analytical and communication skills.
- Basic knowledge of operating systems (Linux/Windows), SQL queries, HTML/CSS/JS, REST APIs, and networking.`
  }
];

// Application State (stored temporarily in memory only)
const state = {
  mode: 'sample', // 'sample' | 'upload'
  selectedSample: null,
  uploadedFile: null,
  activePdfBuffer: null,
  activeCandidateName: '',
  activeResumeLabel: '',
  isPreviewVisible: false,
  selectedJobPresetId: null,
  lastAnalysis: null,
  lastJobDescription: '',
  analysisRunId: 0,
  activeAbortController: null
};

// DOM Elements
const statusMessage = document.getElementById('statusMessage');
const tabSampleBtn = document.getElementById('tabSampleBtn');
const tabUploadBtn = document.getElementById('tabUploadBtn');
const tabFormBtn = document.getElementById('tabFormBtn');
const samplePanel = document.getElementById('samplePanel');
const uploadPanel = document.getElementById('uploadPanel');
const formPanel = document.getElementById('formPanel');
const sampleResumeList = document.getElementById('sampleResumeList');
const resumeFileInput = document.getElementById('resumeFileInput');
const removeFileBtn = document.getElementById('removeFileBtn');
const uploadedFileInfo = document.getElementById('uploadedFileInfo');
const formFullName = document.getElementById('formFullName');
const formEducation = document.getElementById('formEducation');
const formSkills = document.getElementById('formSkills');
const formProjects = document.getElementById('formProjects');
const formExperience = document.getElementById('formExperience');
const formCertifications = document.getElementById('formCertifications');
const fillSampleFormBtn = document.getElementById('fillSampleFormBtn');
const clearFormBtn = document.getElementById('clearFormBtn');
const selectedResumeLabel = document.getElementById('selectedResumeLabel');
const togglePreviewBtn = document.getElementById('togglePreviewBtn');
const pdfPreviewWrapper = document.getElementById('pdfPreviewWrapper');
const pdfPreviewContainer = document.getElementById('pdfPreviewContainer');
const previewPageInfo = document.getElementById('previewPageInfo');
const templatePreviewWrapper = document.getElementById('templatePreviewWrapper');
const templatePreviewText = document.getElementById('templatePreviewText');
const jobPresetList = document.getElementById('jobPresetList');
const selectedJobLabel = document.getElementById('selectedJobLabel');
const jdSelectBar = document.getElementById('jdSelectBar');
const jobPresetSearch = document.getElementById('jobPresetSearch');
const openJobModalBtn = document.getElementById('openJobModalBtn');
const closeJobModalBtn = document.getElementById('closeJobModalBtn');
const jobPresetModal = document.getElementById('jobPresetModal');
const clearJdBtn = document.getElementById('clearJdBtn');
const jobDescriptionInput = document.getElementById('jobDescriptionInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadingIndicator = document.getElementById('loadingIndicator');
const resultsSection = document.getElementById('resultsSection');
const aiStatusFooter = document.getElementById('aiStatusFooter');
const downloadReportBtn = document.getElementById('downloadReportBtn');
const resetAnalysisBtn = document.getElementById('resetAnalysisBtn');

// --- Status & Error Helpers ---
function showStatus(message, type = 'error') {
  statusMessage.textContent = message;
  statusMessage.className = `status-box ${type}`;
}

function clearStatus() {
  statusMessage.textContent = '';
  statusMessage.className = 'status-box hidden';
}

function setAiStatusFooter(message = '', isError = false) {
  if (!aiStatusFooter) return;
  if (!message) {
    aiStatusFooter.textContent = '';
    aiStatusFooter.className = 'ai-status-footer hidden';
    return;
  }
  aiStatusFooter.textContent = message;
  aiStatusFooter.className = isError ? 'ai-status-footer error' : 'ai-status-footer';
}

function clearPreviousResults() {
  state.analysisRunId += 1;
  if (state.activeAbortController) {
    state.activeAbortController.abort();
    state.activeAbortController = null;
  }
  state.lastAnalysis = null;
  state.lastJobDescription = '';
  loadingIndicator.classList.add('hidden');
  setAiStatusFooter('');
  resultsSection.classList.add('hidden');
}

// --- Render Sample Resume Library ---
function renderSampleResumeCards() {
  sampleResumeList.innerHTML = '';

  SAMPLE_RESUMES.forEach((sample) => {
    const card = document.createElement('div');
    const isSelected = state.mode === 'sample' && state.selectedSample?.id === sample.id;
    card.className = `sample-card${isSelected ? ' selected' : ''}`;

    const infoDiv = document.createElement('div');

    const headerRow = document.createElement('div');
    headerRow.className = 'sample-card-head';

    const avatarEl = document.createElement('div');
    avatarEl.className = 'sample-avatar';
    const initials = sample.candidateName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
    avatarEl.textContent = initials;

    const headText = document.createElement('div');
    const titleEl = document.createElement('div');
    titleEl.className = 'sample-title';
    titleEl.textContent = sample.candidateName;

    const roleEl = document.createElement('div');
    roleEl.className = 'sample-role-text';
    roleEl.textContent = sample.title;

    headText.appendChild(titleEl);
    headText.appendChild(roleEl);
    headerRow.appendChild(avatarEl);
    headerRow.appendChild(headText);

    const skillsEl = document.createElement('div');
    skillsEl.className = 'sample-meta';
    const skillsLabel = document.createElement('strong');
    skillsLabel.textContent = 'Skills: ';
    skillsEl.appendChild(skillsLabel);
    skillsEl.appendChild(document.createTextNode(sample.skillsSummary));

    infoDiv.appendChild(headerRow);
    infoDiv.appendChild(skillsEl);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'sample-actions';

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = isSelected ? 'primary-btn' : 'secondary-btn';
    selectBtn.textContent = isSelected ? 'Selected' : 'Select Resume';
    selectBtn.addEventListener('click', () => selectSampleResume(sample, false));

    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'secondary-btn';
    previewBtn.textContent = 'Preview';
    previewBtn.addEventListener('click', () => selectSampleResume(sample, true));

    actionsDiv.appendChild(selectBtn);
    actionsDiv.appendChild(previewBtn);

    card.appendChild(infoDiv);
    card.appendChild(actionsDiv);
    sampleResumeList.appendChild(card);
  });
}

// --- Render Selectable Job Description Presets ---
function renderJobPresets() {
  jobPresetList.innerHTML = '';
  const query = (jobPresetSearch?.value || '').trim().toLowerCase();

  const filtered = query
    ? JOB_PRESETS.filter(
        (preset) =>
          preset.title.toLowerCase().includes(query) ||
          preset.subtitle.toLowerCase().includes(query)
      )
    : JOB_PRESETS;

  if (filtered.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.className = 'help-text';
    emptyMsg.textContent = 'No matching job roles found. Try another keyword or paste a custom JD.';
    jobPresetList.appendChild(emptyMsg);
    return;
  }

  filtered.forEach((preset) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isSelected = state.selectedJobPresetId === preset.id;
    btn.className = `jd-preset-btn${isSelected ? ' selected' : ''}`;

    const titleSpan = document.createElement('span');
    titleSpan.className = 'jd-preset-title';
    titleSpan.textContent = preset.title;

    const subSpan = document.createElement('span');
    subSpan.className = 'jd-preset-sub';
    subSpan.textContent = preset.subtitle;

    btn.appendChild(titleSpan);
    btn.appendChild(subSpan);
    btn.addEventListener('click', () => selectJobPreset(preset));

    jobPresetList.appendChild(btn);
  });
}

function openJobModal() {
  if (jobPresetSearch) jobPresetSearch.value = '';
  renderJobPresets();
  jobPresetModal.classList.remove('hidden');
  if (jobPresetSearch) jobPresetSearch.focus();
}

function closeJobModal() {
  jobPresetModal.classList.add('hidden');
}

function updateJobDescriptionMeta() {
  const hasText = jobDescriptionInput.value.trim().length > 0;
  clearJdBtn.disabled = jobDescriptionInput.value.length === 0;
  jdSelectBar.classList.toggle('has-role', hasText);
}

function selectJobPreset(preset) {
  clearStatus();
  clearPreviousResults();
  state.selectedJobPresetId = preset.id;
  selectedJobLabel.textContent = preset.title;
  jobDescriptionInput.value = preset.description;
  updateJobDescriptionMeta();
  renderJobPresets();
  closeJobModal();
}

// --- Select a Built-in Sample Resume ---
async function selectSampleResume(sample, openPreview) {
  clearStatus();
  clearPreviousResults();

  try {
    const response = await fetch(sample.filePath);
    if (!response.ok) {
      throw new Error(`Could not load sample PDF (${sample.filePath}).`);
    }

    const buffer = await response.arrayBuffer();
    state.mode = 'sample';
    state.selectedSample = sample;
    state.activePdfBuffer = buffer;
    state.activeCandidateName = sample.candidateName;
    state.activeResumeLabel = `${sample.candidateName} – ${sample.title}`;

    selectedResumeLabel.textContent = state.activeResumeLabel;
    togglePreviewBtn.disabled = false;
    renderSampleResumeCards();

    if (openPreview || state.isPreviewVisible) {
      state.isPreviewVisible = true;
      await renderPdfPreview(buffer);
    }
  } catch (err) {
    showStatus(err.message || 'Failed to load the selected sample resume.');
  }
}

// --- Handle Custom PDF Upload ---
async function handleCustomFileUpload(event) {
  clearStatus();
  clearPreviousResults();

  const file = event.target.files[0];
  if (!file) return;

  // Validate file type
  const isPdfType = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfType) {
    resumeFileInput.value = '';
    showStatus('Invalid file type. Please upload a PDF file only.');
    return;
  }

  // Validate file size
  if (file.size === 0) {
    resumeFileInput.value = '';
    showStatus('The uploaded PDF file is empty.');
    return;
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    resumeFileInput.value = '';
    showStatus('File size exceeds the 5 MB limit. Please upload a smaller PDF.');
    return;
  }

  try {
    const buffer = await file.arrayBuffer();

    // Verify extractable text right away using PDF.js
    const extracted = await extractTextFromPdfBuffer(buffer);
    if (!extracted || extracted.replace(/\s+/g, '').length < 30) {
      resumeFileInput.value = '';
      showStatus('This PDF contains no extractable readable text (it may be a scanned image PDF). Please upload a text-based PDF.');
      return;
    }

    state.mode = 'upload';
    state.uploadedFile = file;
    state.activePdfBuffer = buffer;
    state.activeCandidateName = inferCandidateNameFromText(extracted, file.name);
    state.activeResumeLabel = `Uploaded PDF: ${file.name}`;

    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    uploadedFileInfo.textContent = `Uploaded: ${file.name} (${sizeKb} KB)`;
    uploadedFileInfo.classList.remove('hidden');
    removeFileBtn.classList.remove('hidden');

    selectedResumeLabel.textContent = state.activeResumeLabel;
    togglePreviewBtn.disabled = false;
    renderSampleResumeCards();

    if (state.isPreviewVisible) {
      await renderPdfPreview(buffer);
    }
  } catch (err) {
    resumeFileInput.value = '';
    showStatus('Could not read the uploaded PDF file. Make sure it is a valid, unencrypted PDF.');
  }
}

function removeUploadedFile() {
  clearStatus();
  clearPreviousResults();

  resumeFileInput.value = '';
  state.uploadedFile = null;
  uploadedFileInfo.textContent = '';
  uploadedFileInfo.classList.add('hidden');
  removeFileBtn.classList.add('hidden');

  if (state.mode === 'upload') {
    state.activePdfBuffer = null;
    state.activeCandidateName = '';
    state.activeResumeLabel = '';
    selectedResumeLabel.textContent = 'None selected';
    togglePreviewBtn.disabled = true;
    hidePdfPreview();
  }
}

// --- Infer Candidate Name for Uploaded Custom PDF ---
function inferCandidateNameFromText(text, fallbackFilename) {
  const firstLine = text.split(/\n+/).map((l) => l.trim()).find((l) => l.length > 0) || '';
  const words = firstLine.split(/\s+/).slice(0, 4).join(' ');
  if (words && words.length >= 3 && words.length <= 45) {
    return words;
  }
  return fallbackFilename.replace(/\.pdf$/i, '');
}

// --- PDF.js Text Extraction ---
async function extractTextFromPdfBuffer(arrayBuffer) {
  if (typeof pdfjsLib === 'undefined') {
    throw new Error('PDF.js library could not load without internet. Use the Enter Resume Details (Form) tab for offline PDF-free analysis.');
  }
  // Pass a copy of the buffer so PDF.js worker transfer never detaches state.activePdfBuffer
  const clonedData = new Uint8Array(arrayBuffer.slice(0));
  const pdfDoc = await pdfjsLib.getDocument({ data: clonedData }).promise;
  let fullText = '';

  for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const textContent = await page.getTextContent();
    let pageText = '';
    for (const item of textContent.items) {
      pageText += item.str + (item.hasEOL ? '\n' : ' ');
    }
    fullText += pageText + '\n';
  }

  return fullText
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line) => line.length > 0)
    .join('\n')
    .trim();
}

// --- PDF.js Visual Canvas Preview ---
async function renderPdfPreview(arrayBuffer) {
  if (typeof pdfjsLib === 'undefined') {
    showStatus('PDF visual preview requires PDF.js from the internet. You can still use Enter Resume Details (Form) offline.');
    return;
  }
  pdfPreviewContainer.innerHTML = '';
  pdfPreviewWrapper.classList.remove('hidden');

  const clonedData = new Uint8Array(arrayBuffer.slice(0));
  const pdfDoc = await pdfjsLib.getDocument({ data: clonedData }).promise;
  previewPageInfo.textContent = `Pages: ${pdfDoc.numPages}`;

  for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.25 });

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({ canvasContext: context, viewport }).promise;
    pdfPreviewContainer.appendChild(canvas);
  }
}

function hidePdfPreview() {
  state.isPreviewVisible = false;
  pdfPreviewWrapper.classList.add('hidden');
  pdfPreviewContainer.innerHTML = '';
  previewPageInfo.textContent = '';
  templatePreviewWrapper.classList.add('hidden');
}

// --- Build Structured Resume Template from Form Inputs ---
function buildResumeTemplateFromForm() {
  const name = formFullName.value.trim();
  const education = formEducation.value.trim();
  const skills = formSkills.value.trim();
  const projects = formProjects.value.trim();
  const experience = formExperience.value.trim();
  const certifications = formCertifications.value.trim();

  const lines = [
    `CANDIDATE NAME: ${name || '[Not Provided]'}`,
    '',
    'EDUCATIONAL QUALIFICATIONS:',
    education || '[Not Provided]',
    '',
    'TECHNICAL SKILLS:',
    skills || '[Not Provided]',
    '',
    'PROJECTS:',
    projects || '[Not Provided]'
  ];

  if (experience) {
    lines.push('', 'INTERNSHIP / EXPERIENCE:', experience);
  }
  if (certifications) {
    lines.push('', 'CERTIFICATIONS:', certifications);
  }

  return lines.join('\n');
}

function updateFormStateDisplay() {
  if (state.mode !== 'form') return;
  const name = formFullName.value.trim();
  const hasCore = Boolean(name || formSkills.value.trim() || formEducation.value.trim());
  state.activeCandidateName = name || 'Form Candidate';
  state.activeResumeLabel = hasCore
    ? `Form Input: ${name || 'Custom Details'}`
    : 'Form Input (Enter details above)';
  selectedResumeLabel.textContent = state.activeResumeLabel;
  togglePreviewBtn.disabled = !hasCore;
  templatePreviewText.textContent = buildResumeTemplateFromForm();
}

// --- Switch Between Sample Library, Upload PDF & Form Input Tabs ---
function switchTab(targetMode) {
  clearStatus();
  pdfPreviewWrapper.classList.add('hidden');
  templatePreviewWrapper.classList.add('hidden');

  tabSampleBtn.classList.toggle('active', targetMode === 'sample');
  tabUploadBtn.classList.toggle('active', targetMode === 'upload');
  tabFormBtn.classList.toggle('active', targetMode === 'form');

  samplePanel.classList.toggle('hidden', targetMode !== 'sample');
  uploadPanel.classList.toggle('hidden', targetMode !== 'upload');
  formPanel.classList.toggle('hidden', targetMode !== 'form');

  if (targetMode === 'sample') {
    if (state.selectedSample) {
      selectSampleResume(state.selectedSample, state.isPreviewVisible);
    } else {
      state.mode = 'sample';
      state.activePdfBuffer = null;
      selectedResumeLabel.textContent = 'None selected';
      togglePreviewBtn.disabled = true;
      hidePdfPreview();
    }
  } else if (targetMode === 'upload') {
    state.mode = 'upload';
    if (state.uploadedFile) {
      handleCustomFileUpload({ target: { files: [state.uploadedFile] } });
    } else {
      state.activePdfBuffer = null;
      state.activeCandidateName = '';
      state.activeResumeLabel = '';
      selectedResumeLabel.textContent = 'None selected';
      togglePreviewBtn.disabled = true;
      hidePdfPreview();
    }
  } else {
    state.mode = 'form';
    state.isPreviewVisible = false;
    updateFormStateDisplay();
  }
}

// --- Render Analysis Results ---
function populateList(elementId, items, emptyFallback) {
  const listEl = document.getElementById(elementId);
  listEl.innerHTML = '';

  if (!items || items.length === 0) {
    const li = document.createElement('li');
    li.textContent = emptyFallback;
    listEl.appendChild(li);
    return;
  }

  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    listEl.appendChild(li);
  });
}

function getNormalizedBreakdown(result) {
  const b = result.score_breakdown;
  if (b && typeof b === 'object') {
    return {
      skills_score: Number(b.skills_score) || 0,
      experience_score: Number(b.experience_score) || 0,
      education_score: Number(b.education_score) || 0,
      keywords_score: Number(b.keywords_score) || 0
    };
  }
  const s = Number(result.ats_score) || 0;
  const skills = Math.round((s / 100) * 40);
  const exp = Math.round((s / 100) * 25);
  const edu = Math.round((s / 100) * 15);
  const kw = Math.max(0, s - (skills + exp + edu));
  return {
    skills_score: skills,
    experience_score: exp,
    education_score: edu,
    keywords_score: kw
  };
}

function displayAnalysisResults(result, shouldScroll = true) {
  const breakdown = getNormalizedBreakdown(result);
  const scoreVal = Number(result.ats_score) || 0;
  document.getElementById('atsScoreValue').textContent = scoreVal;

  const scoreBox = document.getElementById('scoreNumberBox');
  const scoreRatingLabel = document.getElementById('scoreRatingLabel');
  scoreBox.classList.remove('score-high', 'score-mid', 'score-low');
  if (scoreVal >= 70) {
    scoreBox.classList.add('score-high');
    scoreRatingLabel.textContent = 'Strong Match';
  } else if (scoreVal >= 40) {
    scoreBox.classList.add('score-mid');
    scoreRatingLabel.textContent = 'Moderate Match';
  } else {
    scoreBox.classList.add('score-low');
    scoreRatingLabel.textContent = 'Needs Improvement';
  }

  document.getElementById('skillsScoreValue').textContent = breakdown.skills_score;
  document.getElementById('experienceScoreValue').textContent = breakdown.experience_score;
  document.getElementById('educationScoreValue').textContent = breakdown.education_score;
  document.getElementById('keywordsScoreValue').textContent = breakdown.keywords_score;

  document.getElementById('skillsBarFill').style.width = `${Math.min(100, (breakdown.skills_score / 40) * 100)}%`;
  document.getElementById('experienceBarFill').style.width = `${Math.min(100, (breakdown.experience_score / 25) * 100)}%`;
  document.getElementById('educationBarFill').style.width = `${Math.min(100, (breakdown.education_score / 15) * 100)}%`;
  document.getElementById('keywordsBarFill').style.width = `${Math.min(100, (breakdown.keywords_score / 20) * 100)}%`;

  document.getElementById('summaryText').textContent = result.summary;

  populateList('matchingSkillsList', result.matching_skills, 'No matching skills identified.');
  populateList('missingSkillsList', result.missing_skills, 'No major missing skills identified.');
  populateList('strengthsList', result.strengths, 'No specific strengths listed.');
  populateList('weaknessesList', result.weaknesses, 'No specific weaknesses listed.');
  populateList('suggestionsList', result.suggestions, 'No additional suggestions provided.');

  resultsSection.classList.remove('hidden');
  if (shouldScroll) {
    resultsSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// --- Offline Local Keyword & Rubric Analyzer (Used when offline or network unavailable) ---
const OFFLINE_SKILL_LIST = [
  'HTML5', 'HTML', 'CSS3', 'CSS', 'JavaScript', 'TypeScript', 'Bootstrap', 'React',
  'Node.js', 'Express.js', 'REST API', 'RESTful', 'JSON', 'MongoDB', 'MySQL',
  'PostgreSQL', 'SQLite', 'SQL', 'RDBMS', 'PL/SQL', 'Core Java', 'Java', 'OOP',
  'JDBC', 'Spring Boot', 'Maven', 'JUnit', 'Python', 'Flask', 'Django', 'Pandas',
  'NumPy', 'Matplotlib', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'Machine Learning',
  'Data Structures', 'Algorithms', 'Excel', 'Power BI', 'Tableau', 'Power Query',
  'Figma', 'Adobe XD', 'Wireframing', 'Prototyping', 'User Research', 'Usability Testing',
  'WCAG', 'Accessibility', 'Git', 'GitHub', 'Linux', 'Bash', 'Docker', 'AWS',
  'EC2', 'S3', 'IAM', 'VPC', 'Networking', 'TCP/IP', 'Android', 'Kotlin',
  'Selenium', 'Postman', 'JIRA', 'Manual Testing', 'Automation', 'CI/CD', 'Jenkins'
];

const STOP_WORDS = new Set([
  'with', 'that', 'this', 'from', 'your', 'will', 'have', 'such', 'plus', 'role',
  'company', 'location', 'responsibilities', 'required', 'qualifications', 'skills',
  'strong', 'basic', 'basics', 'familiarity', 'knowledge', 'experience', 'using',
  'build', 'write', 'work', 'team', 'fresher', 'degree', 'related', 'field', 'clean',
  'good', 'data', 'application', 'applications', 'software', 'developer', 'engineer'
]);

function containsWholeTerm(haystackLower, term) {
  const escaped = term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
  return pattern.test(haystackLower);
}

function analyzeResumeOffline(resumeText, jobDescription) {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  // 1. Skills Match (up to 40 points)
  const jdSkills = [];
  for (const skill of OFFLINE_SKILL_LIST) {
    if (containsWholeTerm(jdLower, skill)) {
      const normalized = skill.toLowerCase();
      if (!jdSkills.some((s) => s.toLowerCase() === normalized)) {
        jdSkills.push(skill);
      }
    }
  }

  const matchingSkills = [];
  const missingSkills = [];
  for (const skill of jdSkills) {
    if (containsWholeTerm(resumeLower, skill)) {
      matchingSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  }

  // Fallback if JD had custom terms outside dictionary
  const jdKeywords = Array.from(
    new Set(
      (jdLower.match(/[a-z][a-z0-9+#.-]{2,}/g) || []).filter(
        (w) => w.length >= 4 && !STOP_WORDS.has(w)
      )
    )
  );
  const matchedKeywords = jdKeywords.filter((kw) => resumeLower.includes(kw));

  let skillsPoints = 0;
  if (jdSkills.length > 0) {
    skillsPoints = Math.round((matchingSkills.length / jdSkills.length) * 40);
  } else if (jdKeywords.length > 0) {
    skillsPoints = Math.round((matchedKeywords.length / jdKeywords.length) * 40);
  }

  // 2. Experience & Projects Relevance (up to 25 points)
  const hasProjects = /project|projects|case study|case studies/i.test(resumeText);
  const hasInternship = /intern|internship|trainee|experience/i.test(resumeText);
  let expPoints = 0;
  if (hasProjects) expPoints += 12;
  if (hasInternship) expPoints += 8;
  if (matchingSkills.length >= 2) expPoints += 5;
  expPoints = Math.min(25, expPoints);

  // 3. Education Relevance (up to 15 points)
  const hasCsDegree = /bca|computer applications|computer science|b\.sc|b\.tech|bachelor/i.test(resumeText);
  const jdAsksDegree = /bca|computer|b\.sc|b\.tech|bachelor|degree/i.test(jobDescription);
  let eduPoints = 0;
  if (hasCsDegree) {
    eduPoints = jdAsksDegree ? 15 : 12;
  } else if (/12th|college|university|diploma/i.test(resumeText)) {
    eduPoints = 8;
  }

  // 4. Keyword Relevance (up to 20 points)
  const keywordRatio = jdKeywords.length > 0 ? matchedKeywords.length / jdKeywords.length : 0.4;
  const keywordPoints = Math.min(20, Math.round(keywordRatio * 20));

  const atsScore = Math.max(0, Math.min(100, skillsPoints + expPoints + eduPoints + keywordPoints));

  // Build practical strengths, weaknesses, and suggestions from actual inputs
  const strengths = [];
  if (matchingSkills.length > 0) {
    strengths.push(`Matched ${matchingSkills.length} relevant skill(s) from the job description: ${matchingSkills.slice(0, 6).join(', ')}.`);
  }
  if (hasCsDegree) {
    strengths.push('Educational background in Computer Applications / Computer Science aligns with fresher technical roles.');
  }
  if (hasProjects) {
    strengths.push('Resume includes practical academic or personal projects demonstrating hands-on implementation.');
  }
  if (hasInternship) {
    strengths.push('Includes internship or practical training experience, which strengthens fresher readiness.');
  }
  if (strengths.length === 0) {
    strengths.push('Resume contains structured text that can be parsed by ATS keyword scanners.');
  }

  const weaknesses = [];
  if (missingSkills.length > 0) {
    weaknesses.push(`Missing ${missingSkills.length} key skill(s) mentioned in the job description: ${missingSkills.slice(0, 6).join(', ')}.`);
  }
  if (!hasProjects) {
    weaknesses.push('No clear Projects section detected to demonstrate practical application of skills.');
  }
  if (!hasInternship) {
    weaknesses.push('No formal internship or industry training section found.');
  }
  if (keywordRatio < 0.35) {
    weaknesses.push('Low overall keyword overlap with the exact terminology used in the target job description.');
  }
  if (weaknesses.length === 0) {
    weaknesses.push('Consider adding measurable project outcomes or metrics to stand out further.');
  }

  const suggestions = [];
  if (missingSkills.length > 0) {
    suggestions.push(`Learn or highlight hands-on projects using missing target skills such as ${missingSkills.slice(0, 4).join(', ')}.`);
  }
  suggestions.push('Include exact keywords and tool names from the target job description in your Technical Skills and Projects sections.');
  suggestions.push('Quantify your project or internship work with specific outcomes (for example, number of screens, records processed, or features built).');

  const summary =
    `Offline Rule-Based Analysis: Estimated compatibility score is ${atsScore}/100 ` +
    `(Skills: ${skillsPoints}/40, Projects & Experience: ${expPoints}/25, Education: ${eduPoints}/15, Keywords: ${keywordPoints}/20). ` +
    `This offline estimate matched ${matchingSkills.length} of ${jdSkills.length || jdKeywords.length} detected job requirements and is provided for educational guidance when internet/AI is unavailable.`;

  return {
    ats_score: atsScore,
    score_breakdown: {
      skills_score: skillsPoints,
      experience_score: expPoints,
      education_score: eduPoints,
      keywords_score: keywordPoints
    },
    matching_skills: matchingSkills,
    missing_skills: missingSkills,
    strengths,
    weaknesses,
    suggestions,
    summary
  };
}

// --- Analyse Resume Workflow (Offline First, Then Upgrade via Gemini AI) ---
async function handleAnalyzeClick() {
  clearStatus();
  clearPreviousResults();

  let resumeText = '';
  if (state.mode === 'form') {
    if (!formFullName.value.trim() || !formEducation.value.trim() || !formSkills.value.trim() || !formProjects.value.trim()) {
      showStatus('Please fill in Full Name, Education, Technical Skills, and Projects in the Resume Form.');
      return;
    }
    updateFormStateDisplay();
    resumeText = buildResumeTemplateFromForm();
  } else {
    if (!state.activePdfBuffer) {
      showStatus('Please select one of the sample resumes, upload your own PDF, or enter details in the Form tab.');
      return;
    }
  }

  const jobDescription = jobDescriptionInput.value.trim();
  if (!jobDescription) {
    showStatus('Job description cannot be empty. Please select a job role or paste a target job description.');
    jobDescriptionInput.focus();
    return;
  }

  const runId = ++state.analysisRunId;
  analyzeBtn.disabled = true;
  loadingIndicator.textContent = 'Generating instant result...';
  loadingIndicator.classList.remove('hidden');

  try {
    // Extract text using PDF.js if using a PDF resume
    if (state.mode !== 'form') {
      resumeText = await extractTextFromPdfBuffer(state.activePdfBuffer);
      if (!resumeText || resumeText.length < 30) {
        throw new Error('No readable text could be extracted from the selected PDF.');
      }
    }

    if (runId !== state.analysisRunId) return;

    // Step 1: Immediately generate & show fast offline result
    const offlineResult = analyzeResumeOffline(resumeText, jobDescription);
    state.lastAnalysis = offlineResult;
    state.lastJobDescription = jobDescription;
    displayAnalysisResults(offlineResult, true);
    analyzeBtn.disabled = false;

    // Step 2: Check internet; if offline, show tiny red error at bottom without replacing offline result
    if (!navigator.onLine) {
      loadingIndicator.classList.add('hidden');
      setAiStatusFooter(
        'Gemini AI generation failed (no internet connection). Showing offline analysis result.',
        true
      );
      return;
    }

    // Step 3: Fetch Gemini AI result in background and replace offline result when ready
    loadingIndicator.textContent = 'Enhancing with Gemini AI...';
    setAiStatusFooter('Refining analysis with Gemini AI...', false);

    const controller = new AbortController();
    state.activeAbortController = controller;
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      if (runId !== state.analysisRunId) return;

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || `Server error (${response.status})`);
      }

      if (typeof data.ats_score !== 'number' && typeof data.summary !== 'string') {
        throw new Error('Invalid response from Gemini AI.');
      }

      // Replace offline result seamlessly with Gemini AI result
      state.lastAnalysis = data;
      state.lastJobDescription = jobDescription;
      displayAnalysisResults(data, false);
      setAiStatusFooter('');
    } catch (aiErr) {
      clearTimeout(timeoutId);
      if (runId !== state.analysisRunId) return;
      if (aiErr && aiErr.name === 'AbortError' && state.activeAbortController !== controller) {
        return;
      }
      const reason =
        aiErr && aiErr.name === 'AbortError'
          ? 'Request timed out'
          : (aiErr?.message || 'Unable to reach Gemini AI');
      // Keep offline result intact and show very small red text at the bottom
      setAiStatusFooter(
        `Gemini AI generation failed (${reason}). Keeping offline analysis result.`,
        true
      );
    } finally {
      if (runId === state.analysisRunId) {
        state.activeAbortController = null;
        loadingIndicator.classList.add('hidden');
      }
    }
  } catch (err) {
    analyzeBtn.disabled = false;
    loadingIndicator.classList.add('hidden');
    showStatus(err.message || 'An error occurred while analyzing the resume.');
  }
}

// --- Pure Vanilla JS PDF Report Generator (No External Libraries Needed) ---
function sanitizePdfText(text) {
  return String(text || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '- ')
    .replace(/[^\x20-\x7E\n]/g, ' ');
}

function escapePdfLiteral(text) {
  return sanitizePdfText(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapReportParagraph(text, fontSize, maxWidthPts) {
  const clean = sanitizePdfText(text).replace(/\r\n/g, '\n');
  const paragraphs = clean.split('\n');
  const approxCharWidth = fontSize * 0.54;
  const maxChars = Math.max(20, Math.floor(maxWidthPts / approxCharWidth));
  const allLines = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      allLines.push('');
      continue;
    }

    const words = trimmed.split(/\s+/);
    let line = '';
    for (const word of words) {
      if (!line) {
        line = word;
      } else if (line.length + 1 + word.length <= maxChars) {
        line += ' ' + word;
      } else {
        allLines.push(line);
        line = word;
      }
    }
    if (line) allLines.push(line);
  }

  return allLines;
}

function buildReportPdfBlob(analysis, meta) {
  const PAGE_WIDTH = 595;
  const PAGE_HEIGHT = 842;
  const MARGIN_X = 48;
  const TOP_Y = 790;
  const MIN_Y = 54;
  const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

  const breakdown = getNormalizedBreakdown(analysis);

  const blocks = [
    { text: 'ResumeCheck AI - Resume Analysis Report', size: 16, bold: true, spaceAfter: 4 },
    { text: `Generated On: ${new Date().toLocaleString()}`, size: 9, spaceAfter: 2 },
    { text: `Candidate Name: ${meta.candidateName || 'Candidate'}`, size: 11, bold: true, spaceAfter: 2 },
    { text: `Resume Source: ${meta.resumeLabel || 'Uploaded Resume'}`, size: 10, dividerAfter: true, spaceAfter: 8 },

    { text: `ESTIMATED ATS COMPATIBILITY SCORE: ${analysis.ats_score} / 100`, size: 13, bold: true, spaceAfter: 2 },
    {
      text: `Score Breakdown: Skills Match (${breakdown.skills_score}/40) | Projects & Experience (${breakdown.experience_score}/25) | Education (${breakdown.education_score}/15) | Keywords (${breakdown.keywords_score}/20)`,
      size: 9.5,
      bold: true,
      spaceAfter: 2
    },
    {
      text: 'Note: This is an estimated compatibility score for educational guidance, not an official company ATS score.',
      size: 9,
      dividerAfter: true,
      spaceAfter: 8
    },

    { text: 'TARGET JOB DESCRIPTION', size: 11, bold: true, spaceAfter: 2 },
    { text: meta.jobDescription, size: 9.5, dividerAfter: true, spaceAfter: 8 },

    { text: 'FINAL SUMMARY', size: 11, bold: true, spaceAfter: 2 },
    { text: analysis.summary, size: 10, dividerAfter: true, spaceAfter: 8 },

    { text: 'MATCHING SKILLS', size: 11, bold: true, spaceAfter: 2 },
    ...(analysis.matching_skills.length
      ? analysis.matching_skills.map((s) => ({ text: `- ${s}`, size: 10 }))
      : [{ text: '- None identified', size: 10 }]),
    { text: '', size: 4, dividerAfter: true, spaceAfter: 6 },

    { text: 'MISSING RELEVANT SKILLS', size: 11, bold: true, spaceAfter: 2 },
    ...(analysis.missing_skills.length
      ? analysis.missing_skills.map((s) => ({ text: `- ${s}`, size: 10 }))
      : [{ text: '- None identified', size: 10 }]),
    { text: '', size: 4, dividerAfter: true, spaceAfter: 6 },

    { text: 'RESUME STRENGTHS', size: 11, bold: true, spaceAfter: 2 },
    ...(analysis.strengths.length
      ? analysis.strengths.map((s) => ({ text: `- ${s}`, size: 10 }))
      : [{ text: '- None listed', size: 10 }]),
    { text: '', size: 4, dividerAfter: true, spaceAfter: 6 },

    { text: 'RESUME WEAKNESSES', size: 11, bold: true, spaceAfter: 2 },
    ...(analysis.weaknesses.length
      ? analysis.weaknesses.map((s) => ({ text: `- ${s}`, size: 10 }))
      : [{ text: '- None listed', size: 10 }]),
    { text: '', size: 4, dividerAfter: true, spaceAfter: 6 },

    { text: 'IMPROVEMENT SUGGESTIONS', size: 11, bold: true, spaceAfter: 2 },
    ...(analysis.suggestions.length
      ? analysis.suggestions.map((s) => ({ text: `- ${s}`, size: 10 }))
      : [{ text: '- None listed', size: 10 }])
  ];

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
    const lines = wrapReportParagraph(block.text, fontSize, CONTENT_WIDTH);

    for (const line of lines) {
      if (y < MIN_Y) flushPage();
      if (line) {
        const escaped = escapePdfLiteral(line);
        currentOps.push(`BT ${fontTag} ${fontSize} Tf 1 0 0 1 ${MARGIN_X} ${y} Tm (${escaped}) Tj ET`);
      }
      y -= lineHeight;
    }

    if (block.dividerAfter) {
      if (y < MIN_Y + 8) flushPage();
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

  const encoder = new TextEncoder();
  const pdfParts = [];
  let byteOffset = 0;
  const objectOffsets = {};

  function appendStr(str) {
    const bytes = encoder.encode(str);
    pdfParts.push(bytes);
    byteOffset += bytes.length;
  }

  function writeObj(objNum, body) {
    objectOffsets[objNum] = byteOffset;
    appendStr(`${objNum} 0 obj\n${body}\nendobj\n`);
  }

  appendStr('%PDF-1.4\n');

  const pageCount = pageStreams.length;
  const pageObjNums = [];
  for (let i = 0; i < pageCount; i++) {
    pageObjNums.push(5 + i * 2);
  }

  writeObj(1, '<< /Type /Catalog /Pages 2 0 R >>');
  writeObj(2, `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pageCount} >>`);
  writeObj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  writeObj(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

  for (let i = 0; i < pageCount; i++) {
    const pageObjNum = 5 + i * 2;
    const contentObjNum = 6 + i * 2;
    const streamStr = pageStreams[i];
    const streamByteLen = encoder.encode(streamStr).length;

    writeObj(
      pageObjNum,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjNum} 0 R >>`
    );
    writeObj(contentObjNum, `<< /Length ${streamByteLen} >>\nstream\n${streamStr}\nendstream`);
  }

  const totalObjects = 4 + pageCount * 2;
  const xrefOffset = byteOffset;

  appendStr(`xref\n0 ${totalObjects + 1}\n`);
  appendStr('0000000000 65535 f \n');
  for (let i = 1; i <= totalObjects; i++) {
    appendStr(`${String(objectOffsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  appendStr(`trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  return new Blob(pdfParts, { type: 'application/pdf' });
}

function downloadAnalysisPdf() {
  if (!state.lastAnalysis) {
    showStatus('No analysis results available to download.');
    return;
  }

  const blob = buildReportPdfBlob(state.lastAnalysis, {
    candidateName: state.activeCandidateName,
    resumeLabel: state.activeResumeLabel,
    jobDescription: state.lastJobDescription
  });

  const safeName = (state.activeCandidateName || 'Candidate').replace(/[^a-z0-9]+/gi, '_');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ResumeCheck_AI_Report_${safeName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// --- Reset for Fresh Analysis ---
function clearResumeFormFields() {
  formFullName.value = '';
  formEducation.value = '';
  formSkills.value = '';
  formProjects.value = '';
  formExperience.value = '';
  formCertifications.value = '';
  templatePreviewText.textContent = '';
}

function handleResetAnalysis() {
  clearStatus();
  clearPreviousResults();
  jobDescriptionInput.value = '';
  state.selectedJobPresetId = null;
  selectedJobLabel.textContent = 'None selected';
  updateJobDescriptionMeta();
  renderJobPresets();
  closeJobModal();
  removeUploadedFile();
  clearResumeFormFields();
  state.selectedSample = null;
  state.activePdfBuffer = null;
  state.activeCandidateName = '';
  state.activeResumeLabel = '';
  selectedResumeLabel.textContent = 'None selected';
  togglePreviewBtn.disabled = true;
  hidePdfPreview();
  switchTab('sample');
  renderSampleResumeCards();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Event Listeners ---
tabSampleBtn.addEventListener('click', () => switchTab('sample'));
tabUploadBtn.addEventListener('click', () => switchTab('upload'));
tabFormBtn.addEventListener('click', () => switchTab('form'));
resumeFileInput.addEventListener('change', handleCustomFileUpload);
removeFileBtn.addEventListener('click', removeUploadedFile);

[formFullName, formEducation, formSkills, formProjects, formExperience, formCertifications].forEach((el) => {
  el.addEventListener('input', () => {
    clearPreviousResults();
    updateFormStateDisplay();
  });
});

fillSampleFormBtn.addEventListener('click', () => {
  clearStatus();
  clearPreviousResults();
  formFullName.value = 'S Patil';
  formEducation.value = 'Bachelor of Computer Applications (BCA) - Pune University (2023 - 2026), CGPA: 8.4/10';
  formSkills.value = 'HTML5, CSS3, JavaScript, Python, SQL, MySQL, Node.js, Git, GitHub';
  formProjects.value = '1. CampusConnect Event Portal (HTML, CSS, JavaScript, Node.js)\n2. ShopEase Storefront UI (HTML5, CSS3, JavaScript)';
  formExperience.value = 'Web Development Intern at PixelCraft Digital Solutions (3 months)';
  formCertifications.value = 'Responsive Web Design - freeCodeCamp';
  updateFormStateDisplay();
});

clearFormBtn.addEventListener('click', () => {
  clearStatus();
  clearPreviousResults();
  clearResumeFormFields();
  updateFormStateDisplay();
  templatePreviewWrapper.classList.add('hidden');
  state.isPreviewVisible = false;
});

openJobModalBtn.addEventListener('click', openJobModal);
closeJobModalBtn.addEventListener('click', closeJobModal);
if (jobPresetSearch) {
  jobPresetSearch.addEventListener('input', renderJobPresets);
}

jobPresetModal.addEventListener('click', (event) => {
  if (event.target === jobPresetModal) {
    closeJobModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !jobPresetModal.classList.contains('hidden')) {
    closeJobModal();
  }
});

clearJdBtn.addEventListener('click', () => {
  clearStatus();
  clearPreviousResults();
  jobDescriptionInput.value = '';
  state.selectedJobPresetId = null;
  selectedJobLabel.textContent = 'None selected';
  updateJobDescriptionMeta();
  renderJobPresets();
  jobDescriptionInput.focus();
});

jobDescriptionInput.addEventListener('input', () => {
  if (state.selectedJobPresetId) {
    state.selectedJobPresetId = null;
    selectedJobLabel.textContent = jobDescriptionInput.value.trim() ? 'Custom Job Description' : 'None selected';
    renderJobPresets();
  } else {
    selectedJobLabel.textContent = jobDescriptionInput.value.trim() ? 'Custom Job Description' : 'None selected';
  }
  updateJobDescriptionMeta();
});

togglePreviewBtn.addEventListener('click', async () => {
  if (state.mode === 'form') {
    if (state.isPreviewVisible) {
      hidePdfPreview();
    } else {
      templatePreviewText.textContent = buildResumeTemplateFromForm();
      templatePreviewWrapper.classList.remove('hidden');
      state.isPreviewVisible = true;
    }
    return;
  }

  if (!state.activePdfBuffer) return;
  if (state.isPreviewVisible) {
    hidePdfPreview();
  } else {
    state.isPreviewVisible = true;
    await renderPdfPreview(state.activePdfBuffer);
  }
});

analyzeBtn.addEventListener('click', handleAnalyzeClick);
downloadReportBtn.addEventListener('click', downloadAnalysisPdf);
resetAnalysisBtn.addEventListener('click', handleResetAnalysis);

// --- Click-to-Cycle Website Color Themes (5 Curated Palettes) ---
const COLOR_THEMES = [
  { id: 'orange', label: 'Sunset Orange' },
  { id: 'blue', label: 'Royal Cobalt' },
  { id: 'teal', label: 'Emerald Teal' },
  { id: 'plum', label: 'Royal Plum' },
  { id: 'neon', label: 'Cyber Neon' }
];
const COLOR_STORAGE_KEY = 'resumecheck_color_theme';
const colorCycleBtn = document.getElementById('colorCycleBtn');
const colorNameLabel = document.getElementById('colorNameLabel');

function applyColorTheme(themeId) {
  const theme = COLOR_THEMES.find((t) => t.id === themeId) || COLOR_THEMES[0];
  if (theme.id === 'orange') {
    document.documentElement.removeAttribute('data-color');
  } else {
    document.documentElement.setAttribute('data-color', theme.id);
  }
  if (colorNameLabel) {
    colorNameLabel.textContent = theme.label;
  }
  return theme.id;
}

function initColorTheme() {
  let savedId = 'orange';
  try {
    const stored = localStorage.getItem(COLOR_STORAGE_KEY);
    if (COLOR_THEMES.some((t) => t.id === stored)) {
      savedId = stored;
    }
  } catch {
    savedId = 'orange';
  }
  applyColorTheme(savedId);
}

if (colorCycleBtn) {
  colorCycleBtn.addEventListener('click', () => {
    const currentId = document.documentElement.getAttribute('data-color') || 'orange';
    const currentIndex = COLOR_THEMES.findIndex((t) => t.id === currentId);
    const nextTheme = COLOR_THEMES[(currentIndex + 1) % COLOR_THEMES.length];
    applyColorTheme(nextTheme.id);
    try {
      localStorage.setItem(COLOR_STORAGE_KEY, nextTheme.id);
    } catch {
      // Ignore storage errors in restricted environments
    }
  });
}

// Initialize Color Theme, Sample Resume Library, and Job Presets on Page Load
initColorTheme();
renderSampleResumeCards();
renderJobPresets();
updateJobDescriptionMeta();
