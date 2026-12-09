// Every fact on this page comes from the CV (public/cv/Sheher-Yar-CV.pdf),
// the GitHub repositories, or the owner's own brief. Nothing here is invented:
// where a detail is unknown (a date, a credential link) the field is left out
// and the UI simply doesn't show it.

export const profile = {
  name: "Sheher Yar",
  role: "AI & Data Science · Technology Curriculum Design",
  location: "Islamabad, Pakistan",
  hometown: "Gilgit-Baltistan",
  email: "sheheryards876@gmail.com",
  github: "sheheryar285",
  githubUrl: "https://github.com/sheheryar285",
  linkedinUrl: "https://www.linkedin.com/in/sheher-y-28210a208/",
  cvUrl: "cv/Sheher-Yar-CV.pdf",
  photo: "images/profile.jpg",
};

export type Experience = {
  org: string;
  role: string;
  start: string;
  end: string;
  place?: string;
  current?: boolean;
  summary?: string;
  points?: string[];
};

export const experience: Experience[] = [
  {
    org: "LearnOBots",
    role: "AI & STEAM Instructor",
    start: "Mar 2025",
    end: "Present",
    place: "Islamabad",
    current: true,
    summary:
      "Hands-on technology teaching in Islamabad Model Schools under the Federal Directorate of Education (FDE).",
    points: [
      "Teach Python, AI, machine learning and STEAM through age-appropriate, hands-on lessons.",
      "Turn complex concepts into real-world skills through engaging, project-based learning.",
      "Built the Smart Classroom Energy Optimization System, a fully functional Arduino prototype that switches lights and fans by occupancy, daylight and temperature.",
    ],
  },
  {
    org: "CAICC / ZICT",
    role: "Tech Content & Curriculum Design Specialist",
    start: "Feb 2025",
    end: "Present",
    current: true,
    summary:
      "The Colorado African Innovation and Cultural Center (CAICC) and Zoe Innovation Cloud Technology (ZICT).",
    points: [
      "Design tech-integrated curricula, manuals and educational content for global learning programs.",
      "Align the YTI technology curriculum with Colorado Career & Technical Education (CTE) standards.",
      "Design the YTI curriculum for Grades 9–12.",
    ],
  },
  {
    org: "Bridge Winter Camp (AKEBP)",
    role: "STEM, ICT & Robotics Instructor",
    start: "Dec 2025",
    end: "Jan 2026",
    summary:
      "Taught STEM, ICT and robotics through interactive, hands-on activities that built problem-solving, creativity and digital literacy.",
  },
  {
    org: "Murabbi",
    role: "AI & Coding Instructor",
    start: "Sep 2024",
    end: "Feb 2025",
    place: "Pakistan",
  },
  {
    org: "Leadership College, Gahkuch",
    role: "Mathematics Teacher",
    start: "Jun 2024",
    end: "Aug 2024",
  },
];

export type Education = { school: string; degree: string; start: string; end: string; note?: string };

export const education: Education[] = [
  {
    school: "National University of Sciences and Technology (NUST)",
    degree: "Associate's degree, Data Science & Artificial Intelligence",
    start: "Jun 2023",
    end: "Dec 2023",
  },
  {
    school: "Karakoram International University (KIU), Gilgit",
    degree: "BS Mathematics",
    start: "Sep 2019",
    end: "Sep 2023",
  },
  {
    school: "Aga Khan Higher Secondary School, Gilgit",
    degree: "Intermediate, Pre-Engineering",
    start: "Apr 2013",
    end: "Apr 2017",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  /** Brand colour used for the card's edge and mark. */
  brand: string;
  mark: string;
  dates?: string;
  detail?: string;
  /** Public verification link. Add it here when you have it. */
  credentialUrl?: string;
  highlight?: boolean;
};

export const certifications: Certification[] = [
  {
    title: "LLM Associate",
    issuer: "Alibaba Cloud",
    brand: "#FF6A00",
    mark: "AC",
    dates: "2025",
    highlight: true,
  },
  {
    title: "Advanced Data Analytics",
    issuer: "Google",
    brand: "#4285F4",
    mark: "G",
    dates: "2025",
    highlight: true,
  },
  {
    title: "Data Science & Artificial Intelligence",
    issuer: "NAVTTC · Prime Minister's Youth Skills Development Program",
    brand: "#2E9E6A",
    mark: "NV",
    dates: "May – Aug 2025",
    detail:
      "Data analysis, machine learning, Python programming and AI concepts through hands-on, industry-oriented projects.",
  },
  {
    title: "STEAM, Computer Science & Entrepreneurship Training",
    issuer: "LearnOBots",
    brand: "#1D8FD1",
    mark: "LB",
    dates: "Jul – Aug 2025",
    detail: "Emerging technologies, problem-solving, innovation and entrepreneurial thinking.",
  },
];

export const learning = {
  title: "Forward Deployed Engineer Training Program",
  detail:
    "Python, testing, FastAPI, Docker, SQL and Postgres: from first scripts to an API on a database with 200,000 orders.",
  url: "https://github.com/sheheryar285/fde-learning-journey",
};

export type SkillGroup = { name: string; blurb: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    name: "AI & Data Science",
    blurb: "From statistics to deep learning and LLMs.",
    skills: ["Python", "Machine Learning", "Deep Learning", "NLP", "Generative AI", "Data Analytics", "TensorFlow", "Keras", "PyTorch", "Transformers"],
  },
  {
    name: "Software Engineering",
    blurb: "Full-stack apps and tested APIs.",
    skills: ["FastAPI", "Pydantic", "SQLAlchemy", "PostgreSQL", "Alembic", "Docker", "pytest", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Embedded & STEAM",
    blurb: "Sensors, microcontrollers and robotics.",
    skills: ["Arduino", "Sensors & Relays", "Robotics", "STEAM Education"],
  },
  {
    name: "Curriculum & Learning Design",
    blurb: "Turning technology into coherent learning pathways.",
    skills: ["Curriculum Design", "Standards Alignment", "Competency Mapping", "Technical Writing", "Instructional Manuals"],
  },
];

export const languages = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Professional working" },
  { name: "Hindi", level: "Full professional" },
];
