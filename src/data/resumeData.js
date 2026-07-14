export const profile = {
  name: "Fahadullah Ahamedullah",
  title: "Final Year AI & Computer Science Student",
  location: "Dubai, UAE",
  phone: "+971 55 317 7855",
  email: "fahadullah269@gmail.com",
  linkedin: "linkedin.com/in/a-fahadullah",
  summary:
    "Final year IT student at Murdoch University Dubai, majoring in Artificial Intelligence and Computer Science. Project work spans AI-driven exoplanet classification, emotion-driven image synthesis, and an award-winning green building AI solution recognised at the Dubai AI Festival. Professional experience includes RAG-based chatbot development and frontend engineering at Innowork, and peer tutoring in C programming at Murdoch University."
};

export const education = {
  degree: "Bachelor of Information Technology, Artificial Intelligence & Computer Science",
  school: "Murdoch University Dubai",
  years: "2023 to Present",
  grad: "Expected Graduation: August 2026",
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
    company: "Innowork",
    role: "Intern",
    location: "Remote",
    period: "Sep 2024 - Dec 2025",
    points: [
      "Redesigned and debugged frontend components across the product using browser DevTools and GenAI-assisted code review, cutting frontend-related overhead by approximately 30%.",
      "Contributed to building conversational AI chatbots using Retrieval-Augmented Generation (RAG), enabling context-aware user queries."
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
    title: "Lumina — AI-Driven Exoplanet Classification",
    stack: "Python, PyTorch, MLP, NASA KOI Data",
    description:
      "Classifies Kepler Objects of Interest (KOIs) from NASA's Exoplanet Archive into CONFIRMED, CANDIDATE, or FALSE POSITIVE categories using a PyTorch-based Multilayer Perceptron trained on 30 astrophysical features."
  },
  {
    title: "Mood Board Generation — Emotion-Driven Image Synthesis",
    stack: "Python, PyTorch, FER2013, RAFDB, Generative AI",
    description:
      "Fusion model combining FER2013 and RAFDB datasets to recognise 7 facial emotion spectrums, deployed into a pipeline that generates personalised mood boards from facial input. Use cases: mental wellness, retail personalisation, creative design tools."
  },
  {
    title: "Developer Trends Dashboard",
    stack: "Python, Plotly, Dash, Stack Overflow Data",
    description:
      "Interactive dashboard analysing 8 years of Stack Overflow survey data exploring how COVID-19 reshaped developer work modes, technology adoption, and job satisfaction across 8 hypotheses."
  },
  {
    title: "Al Khudra — AI-Driven Green Building Solution",
    stack: "AI, Software Engineering, Sustainability",
    description:
      "Two-time award-winning AI-driven software solution for green building, recognised at the Dubai AI Festival. Covered Corporate CSR, Zero Energy Building concepts, and sustainable material passports."
  },
  {
    title: "Humsafar — AI-Powered Public Issue Reporting Platform",
    stack: "IBM Granite, Generative AI, NLP",
    description:
      "Built during a 72-hour IBM TechXchange Challenge. Users submit complaints via photo, voice, or text; IBM Granite models understand, summarise, prioritise, and route them automatically."
  },
  {
    title: "PennyWise — Student Finance & Financial Literacy App",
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
