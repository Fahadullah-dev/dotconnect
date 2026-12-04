export const profile = {
  name: "Fahadullah Ahamedullah",
  title: "Junior AI Engineer at INNOWORK",
  location: "Dubai, UAE",
  phone: "+971 55 317 7855",
  email: "fahadullah269@gmail.com",
  linkedin: "https://www.linkedin.com/in/a-fahadullah/",
  github: "https://github.com/Fahadullah-dev",
  // Drop a square headshot at public/profile.jpg and set this to "profile.jpg".
  photo: null,
  summary:
    "AI & Computer Science graduate building MCP servers and agentic AI workflows for workforce intelligence platforms at INNOWORK in Dubai. Before that: exoplanet classifiers, emotion-driven image synthesis, open-source dev tooling, and an award-winning green building AI."
};

export const education = {
  degree: "Bachelor of Information Technology, Artificial Intelligence & Computer Science",
  school: "Murdoch University Dubai",
  years: "Sep 2023 to Aug 2026",
  grad: "Graduated",
  coursework: [
    "Machine Learning",
    "Artificial Intelligence and Intelligent Agents",
    "AI System Design",
    "Intelligent Systems",
    "Data Structures and Algorithms",
    "Object Oriented Programming"
  ]
};

export const skills = {
  Languages: ["Python", "C", "Java", "JavaScript", "HTML", "CSS"],
  "Frameworks & Libraries": ["PyTorch", "TensorFlow", "Scikit-Learn", "NumPy", "Pandas", "Matplotlib", "LangChain"],
  "AI / Cloud": ["AWS SageMaker", "AWS Bedrock", "AWS Rekognition", "AWS Comprehend", "AWS Lex", "RAG", "MCP", "IBM Granite"],
  "Tools & Platforms": ["Node.js", "Express.js", "React", "Git", "GitHub", "VS Code", "Jupyter Notebook"]
};

export const experience = [
  {
    company: "INNOWORK",
    role: "Junior AI Engineer",
    location: "Dubai, UAE",
    period: "Sep 2026 - Present",
    points: [
      "Build AI-powered tools, including MCP servers and agentic AI workflows, that extend INNOWORK's capacity building and workforce intelligence platforms.",
      "Meet clients in Dubai to capture AI enablement requirements, translating workforce planning, skills development and talent analytics needs into technical specifications.",
      "Collaborate with cross-functional teams across India and the UAE through shared sprints, code reviews and clear handoffs."
    ]
  },
  {
    company: "INNOWORK",
    role: "AI Intern",
    location: "Remote",
    period: "Sep 2024 - Dec 2025",
    points: [
      "Redesigned and debugged frontend components across the product using browser DevTools and GenAI-assisted code review, cutting frontend-related overhead by approximately 30%.",
      "Contributed to conversational AI chatbots built on Retrieval-Augmented Generation (RAG), and supported testing and refinement of responses for relevance and accuracy."
    ]
  },
  {
    company: "Murdoch University Dubai",
    role: "PASS Tutor",
    location: "Dubai",
    period: "May 2025 - Aug 2025",
    points: [
      "Supported course delivery by assisting the professor during lab sessions, in-class assessments, and assignment reviews.",
      "Taught C programming fundamentals and logical problem-solving strategies, helping reduce student error rates in lab exercises."
    ]
  }
];

export const projects = [
  {
    title: "flakelens — Local-First Flaky Test Detector",
    category: "Open source",
    figure: "Wilson CI",
    featured: true,
    stack: "Python, pytest plugin, MCP Server, Statistics",
    description:
      "Open-source tool that finds flaky tests from JUnit XML or TAP history using a Wilson score confidence interval instead of naive failure counts. Runs entirely locally as a pytest plugin, an MCP server, or a Python library — no CI vendor or account needed.",
    link: "https://github.com/Fahadullah-dev/flakelens"
  },
  {
    title: "Lumina — AI-Driven Exoplanet Classification",
    category: "Machine learning",
    figure: "30 features",
    stack: "Python, PyTorch, MLP, NASA KOI Data",
    description:
      "Classifies Kepler Objects of Interest (KOIs) from NASA's Exoplanet Archive into CONFIRMED, CANDIDATE, or FALSE POSITIVE categories using a PyTorch-based Multilayer Perceptron trained on 30 astrophysical features."
  },
  {
    title: "Mood Board Generation — Emotion-Driven Image Synthesis",
    category: "Computer vision",
    figure: "7 emotions",
    stack: "Python, PyTorch, FER2013, RAFDB, Generative AI",
    description:
      "Fusion model combining FER2013 and RAFDB datasets to recognise 7 facial emotion spectrums, deployed into a pipeline that generates personalised mood boards from facial input. Use cases: mental wellness, retail personalisation, creative design tools."
  },
  {
    title: "Developer Trends Dashboard",
    category: "Data viz",
    figure: "8 years",
    stack: "Python, Plotly, Dash, Stack Overflow Data",
    description:
      "Interactive dashboard analysing 8 years of Stack Overflow survey data exploring how COVID-19 reshaped developer work modes, technology adoption, and job satisfaction across 8 hypotheses."
  },
  {
    title: "Al Khudra — AI-Driven Green Building Solution",
    category: "Award · Dubai AI Festival",
    figure: "2× winner",
    stack: "AI, Software Engineering, Sustainability",
    description:
      "Two-time award-winning AI-driven software solution for green building, recognised at the Dubai AI Festival. Covered Corporate CSR, Zero Energy Building concepts, and sustainable material passports."
  },
  {
    title: "Humsafar — AI-Powered Public Issue Reporting Platform",
    category: "Hackathon · IBM",
    figure: "72 hours",
    stack: "IBM Granite, Generative AI, NLP",
    description:
      "Built during a 72-hour IBM TechXchange Challenge. Users submit complaints via photo, voice, or text; IBM Granite models understand, summarise, prioritise, and route them automatically."
  },
  {
    title: "PennyWise — Student Finance & Financial Literacy App",
    category: "Award · FinTech",
    figure: "2nd prize",
    stack: "FinTech, Pitching, Product Development",
    description:
      "A smart solution enabling students to manage finances and build financial literacy. 2nd Prize Winner at the Murdoch University FinTech Elevator Challenge."
  }
];

export const certifications = [
  "AWS Certified AI Practitioner (Amazon Web Services, Jan 2026)",
  "Lean Six Sigma Yellow Belt — DMAIC, process mapping, root-cause analysis (MF Opex, Apr 2026)"
];

export const leadership = [
  "Media Club Coordinator, Murdoch University — organised workshops and cross-society events",
  "Tech Lead, Bits & Bytes Computing Society — led ML/DL/Transformer technical sessions",
  "Director of Cloud Innovation, AWS Student Builder Group — delivered AWS cloud events on campus"
];

export const languages = ["English (Fluent)", "Tamil (Native)", "Hindi (Fluent)", "Malayalam (Fluent)", "Arabic (Basic)"];

export const stats = [
  { value: "’24", label: "building AI products at INNOWORK since 2024" },
  { value: "3", label: "competition awards" },
  { value: "AWS", label: "Certified AI Practitioner" },
  { value: "5", label: "spoken languages" }
];
