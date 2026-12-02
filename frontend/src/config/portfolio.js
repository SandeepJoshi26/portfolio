/**
 * CENTRAL EDITABLE CONFIG — edit your details here.
 * Everything on the site reads from this file when the backend is
 * unavailable, and the backend seed data mirrors it. Replace every
 * value marked EDITABLE with your own real information.
 * Do NOT invent employers, certificates or achievements here.
 */

// ---- EDITABLE: personal details ----
export const profile = {
  fullName: "Sandeep Joshi",
  title: "B.Tech CSE Student · AI / ML",
  shortBio:
    "B.Tech Computer Science student specialising in AI/ML. I build machine-learning projects end to end — data, training, evaluation and a working demo — and I am learning full-stack web development with React and Django.",
  about:
    "I am a B.Tech Computer Science student focused on artificial intelligence and machine learning. I enjoy turning a dataset into a working product: cleaning the data, training a model, measuring it honestly, and shipping a demo someone can actually use. Alongside ML I am building full-stack skills with React, Django and REST APIs, and I am looking for internship opportunities where I can learn from a real team and contribute real work.",
  location: "Dwarahat, Uttarakhand, India", // EDITABLE
  email: "", // EDITABLE — add your email to show it on the Contact page
  github: "https://github.com/SandeepJoshi26",
  linkedin: "", // EDITABLE — add your LinkedIn URL
  twitter: "",
  interests: ["Machine Learning", "Computer Vision", "Web Development", "Open Source", "Reading research papers"],
  careerObjective:
    "To secure an AI/ML internship where I can apply what I have built in college projects to real problems, learn production practices from experienced engineers, and grow into a full-stack ML developer.",
};

// ---- EDITABLE: education ----
export const education = [
  {
    id: 1,
    degree: "B.Tech, Computer Science and Engineering",
    institution: "Bipin Tripathi Kumaon Institute of Technology, Dwarahat",
    university: "Veer Madho Singh Bhandari Uttarakhand Technical University",
    fieldOfStudy: "Computer Science and Engineering (AI/ML focus)",
    startYear: 2023,
    endYear: null, // null = ongoing
    description: "Undergraduate degree with a focus on artificial intelligence and machine learning.",
  },
];

// ---- Skills: grouped, NO percentages (by design) ----
export const skills = {
  programming: ["Python", "C/C++", "JavaScript"],
  ai_ml: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn", "TensorFlow", "PyTorch"],
  web: ["HTML", "CSS", "React", "Django", "Django REST Framework"],
  tools: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Postman"],
};
export const skillCategoryLabels = {
  programming: "Programming",
  ai_ml: "AI / ML",
  web: "Web Development",
  tools: "Tools",
};

// ---- EDITABLE: projects (real ones first; samples clearly flagged) ----
export const projects = [
  {
    id: 1,
    title: "License Plate Recognition",
    description:
      "Three-stage pipeline: plate detection (OpenCV), character segmentation, and SVC character recognition trained on 3,060 synthetic samples (34 classes). Includes a Streamlit demo.",
    category: "ai_ml",
    techStack: ["Python", "OpenCV", "Scikit-learn", "Streamlit"],
    githubUrl: "https://github.com/SandeepJoshi26/Licence-plate-recognization-",
    liveUrl: "https://dfntiwqkndefmc2jnheh7s.streamlit.app/",
    featured: true,
    isSample: false,
  },
  {
    id: 2,
    title: "Telco Customer Churn Predictor",
    description:
      "End-to-end ML project on Telco customer data: cleaning, feature engineering, Logistic Regression training and evaluation (73.8% accuracy), with a Streamlit demo.",
    category: "ai_ml",
    techStack: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    githubUrl: "",
    liveUrl: "",
    featured: true,
    isSample: false,
  },
  {
    id: 3,
    title: "Personal Portfolio Website (Sample)",
    description:
      "Sample entry — this very project: React + Vite frontend, Django REST Framework backend, SQLite. Replace the description and links with your own deployed version.",
    category: "web",
    techStack: ["React", "Vite", "Django", "Django REST Framework", "SQLite"],
    githubUrl: "",
    liveUrl: "",
    featured: false,
    isSample: true,
  },
  {
    id: 4,
    title: "Student Result Dashboard (Sample)",
    description:
      "Sample web project idea: a dashboard that lists students, filters by branch/semester and shows grade summaries. Build it, then replace this placeholder with the real repo link.",
    category: "web",
    techStack: ["React", "Django REST Framework", "SQLite"],
    githubUrl: "",
    liveUrl: "",
    featured: false,
    isSample: true,
  },
];

// ---- EDITABLE: experience — SAMPLE ONLY, no real employer claimed ----
export const experience = [
  {
    id: 1,
    role: "AI/ML Intern (Sample — replace with a real role)",
    organisation: "Sample Organisation",
    startDate: "2026-06-01",
    endDate: "2026-07-31",
    isCurrent: false,
    description:
      "SAMPLE PLACEHOLDER. No real employer is claimed here. Replace this entry in Django Admin with a real internship once you have one, or delete it.",
    isSample: true,
  },
];

// ---- Certifications: SAMPLE PLACEHOLDERS ONLY. Add real ones in Admin. ----
export const certifications = [
  {
    id: 1,
    name: "Sample Certification — Replace With Your Own",
    issuer: "Sample Issuer",
    issueDate: null,
    credentialUrl: "",
    isSample: true,
    description: "SAMPLE PLACEHOLDER. Do not present this as a real certificate.",
  },
];

export const projectCategories = [
  { value: "all", label: "All Projects" },
  { value: "ai_ml", label: "AI / ML" },
  { value: "web", label: "Web Development" },
  { value: "other", label: "Other" },
];
