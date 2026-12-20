export type CvCategory = "general" | "web" | "ai" | "games" | "nodejs" | "cyber";

export type LocalizedText = {
  fr: string;
  en: string;
};

export type LocalizedList = {
  fr: string[];
  en: string[];
};

export interface CvExperience {
  period: LocalizedText;
  role: LocalizedText;
  company: LocalizedText;
  tasks: LocalizedList;
}

export interface CvProject {
  title: LocalizedText;
  description: LocalizedText;
  techs: string[];
}

export type CvSkillGroupKey = "languages" | "frameworks" | "databases" | "api" | "systems" | "tools" | "devtools" | "other" | "ai";
export type CvSkillGroups = Record<CvSkillGroupKey, string[]>;

export interface CvEducation {
  period: LocalizedText;
  degree: LocalizedText;
  school: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  subjects: LocalizedList;
  achievements: LocalizedList;
}

export interface CvContent {
  header: {
    name: string;
    role: LocalizedText;
    location: LocalizedText;
    email: string;
    phone: string;
    portfolio: string;
    github: string;
    linkedin: string;
    tryhackme: string;
    photo: string;
  };
  profile: LocalizedText;
  sectionTitles: Record<"profile" | "education" | "experience" | "projects" | "skills" | "softSkills" | "languages" | "interests", LocalizedText>;
  education: CvEducation[];
  experiences: CvExperience[];
  projects: CvProject[];
  skillLabels: Record<CvSkillGroupKey, LocalizedText>;
  skills: CvSkillGroups;
  softSkills: LocalizedList;
  languages: LocalizedList;
  interests: LocalizedList;
}

export const defaultCvContent: CvContent = {
  header: {
    name: "DEKENI Toha",
    role: {
      fr: "Étudiant en Informatique & IA · Orientation Cybersécurité",
      en: "Computer Science & AI Student · Cybersecurity",
    },
    location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
    email: "dekenitoha097@gmail.com",
    phone: "+212 681870979",
    portfolio: "https://dekenitoha-engineering.vercel.app",
    github: "https://github.com/dekenitoha097-sys",
    linkedin: "https://www.linkedin.com/in/toha-dekeni",
    tryhackme: "https://tryhackme.com/p/dekenitoha097",
    photo: "",
  },
  profile: {
    fr: "Étudiant en troisième année de cycle Informatique et Intelligence Artificielle à HESTIM, je m’intéresse à la cybersécurité, aux réseaux et au développement logiciel. J’apprends par la pratique à travers des projets, des laboratoires et des challenges techniques.",
    en: "Third-year Computer Science and Artificial Intelligence student at HESTIM, interested in cybersecurity, networking, and software development. I learn through hands-on projects, labs, and technical challenges.",
  },
  sectionTitles: {
    profile: { fr: "Profil", en: "Profile" },
    education: { fr: "Formation", en: "Education" },
    experience: { fr: "Expériences et projets", en: "Experience and Projects" },
    projects: { fr: "Projets complémentaires", en: "Additional Projects" },
    skills: { fr: "Compétences", en: "Skills" },
    softSkills: { fr: "Qualités", en: "Strengths" },
    languages: { fr: "Langues", en: "Languages" },
    interests: { fr: "Centres d’intérêt", en: "Interests" },
  },
  education: [
    {
      period: { fr: "2026 - 2027 · En cours", en: "2026 - 2027 · In progress" },
      degree: { fr: "3e année - Informatique & Intelligence Artificielle", en: "3rd Year - Computer Science & Artificial Intelligence" },
      school: { fr: "HESTIM", en: "HESTIM" },
      location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
      description: { fr: "Année en cours, orientée vers le développement web, les systèmes et les infrastructures informatiques.", en: "Current year focused on web development, systems, and IT infrastructure." },
      subjects: {
        fr: ["Programmation des bases de données", "Conception orientée objet & UML", "Robotique : Python et ROS 2", "Développement web full-stack", "Structures de données", "Interface homme-machine", "Initiation ERP SAP S/4HANA"],
        en: ["Database programming", "Object-oriented design & UML", "Robotics: Python and ROS 2", "Full-stack web development", "Data structures", "Human-computer interaction", "Introduction to SAP S/4HANA ERP"],
      },
      achievements: { fr: ["Progression en développement backend avec PHP", "Renforcement des compétences en systèmes et réseaux"], en: ["Progress in backend development with PHP", "Strengthened systems and networking skills"] },
    },
    {
      period: { fr: "2025 - 2026 · Validée", en: "2025 - 2026 · Completed" },
      degree: { fr: "2e année - Informatique & Intelligence Artificielle", en: "2nd Year - Computer Science & Artificial Intelligence" },
      school: { fr: "HESTIM", en: "HESTIM" },
      location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
      description: { fr: "Année universitaire validée à HESTIM Casablanca.", en: "Academic year completed at HESTIM Casablanca." },
      subjects: { fr: ["Développement web", "Bases de données", "Réseaux", "Architecture des ordinateurs", "Automate programmable"], en: ["Web development", "Databases", "Networking", "Computer architecture", "Programmable logic controllers"] },
      achievements: { fr: ["Progression sur les modules système et réseaux", "Renforcement en développement web et bases de données"], en: ["Progress in systems and networking modules", "Strengthened web development and database skills"] },
    },
    {
      period: { fr: "2024 - 2025 · Validée", en: "2024 - 2025 · Completed" },
      degree: { fr: "1re année - Informatique", en: "1st Year - Computer Science" },
      school: { fr: "HESTIM", en: "HESTIM" },
      location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
      description: { fr: "Acquisition des fondamentaux de l’informatique et de la communication professionnelle.", en: "Built foundations in computer science and professional communication." },
      subjects: { fr: ["Fondamentaux de la programmation", "Structures de données", "Algorithmique", "Bases de données", "Expression et communication"], en: ["Programming fundamentals", "Data structures", "Algorithms", "Databases", "Communication"] },
      achievements: { fr: ["Maîtrise des bases en programmation et algorithmique", "Construction d’une base solide en structures de données"], en: ["Gained programming and algorithm fundamentals", "Built a strong foundation in data structures"] },
    },
    {
      period: { fr: "2023 - 2024", en: "2023 - 2024" },
      degree: { fr: "Baccalauréat scientifique · Mention Bien", en: "Scientific Baccalaureate · Good Honors" },
      school: { fr: "Lycée de Sokodé", en: "Sokodé High School" },
      location: { fr: "Sokodé, Togo", en: "Sokodé, Togo" },
      description: { fr: "Baccalauréat scientifique obtenu avec Mention Bien.", en: "Scientific baccalaureate awarded with Good Honors." },
      subjects: { fr: ["Mathématiques", "Physique-chimie", "Sciences de la vie et de la Terre"], en: ["Mathematics", "Physics and chemistry", "Life and Earth sciences"] },
      achievements: { fr: ["Mention Bien", "Solide raisonnement scientifique"], en: ["Good Honors", "Strong scientific reasoning"] },
    },
  ],
  experiences: [
    {
      period: { fr: "Juin - Août 2026", en: "June - August 2026" },
      role: { fr: "Stage · Développement IoT et robotique", en: "Internship · IoT and Robotics Development" },
      company: { fr: "H-FAB, laboratoire de HESTIM", en: "H-FAB, HESTIM laboratory" },
      tasks: {
        fr: ["Conçu une flotte de deux robots autonomes basés sur ESP32.", "Mis en place la communication robots-serveur via MQTT et développé le serveur de dispatch.", "Réalisé une interface web de supervision et de gestion de la flotte.", "Pris en compte la sécurité dans l’architecture du système."],
        en: ["Designed a fleet of two autonomous ESP32-based robots.", "Set up robot-server communication with MQTT and developed the dispatch server.", "Built a web interface to monitor and manage the fleet.", "Considered security in the system architecture."],
      },
    },
  ],
  projects: [
    {
      title: { fr: "Home lab Active Directory", en: "Active Directory Home Lab" },
      description: { fr: "Montage d’un domaine lab.local avec Windows Server 2022, un client Windows 10 et Kali Linux. Configuration d’Active Directory, DNS, utilisateurs, partages SMB et permissions NTFS ; observation des services avec Nmap et smbclient.", en: "Built a lab.local domain with Windows Server 2022, a Windows 10 client, and Kali Linux. Configured Active Directory, DNS, users, SMB shares, and NTFS permissions; observed services with Nmap and smbclient." },
      techs: ["Windows Server 2022", "Active Directory", "DNS", "SMB", "Kali Linux", "Nmap"],
    },
    {
      title: { fr: "Tests web avec Burp Suite, DVWA et Juice Shop", en: "Web Testing with Burp Suite, DVWA, and Juice Shop" },
      description: { fr: "Installation et exploration de DVWA et OWASP Juice Shop. Tests en laboratoire de failles du Top 10 OWASP : Broken Access Control, CSRF, XSS et injections SQL.", en: "Installed and explored DVWA and OWASP Juice Shop. Tested OWASP Top 10 vulnerabilities in a lab: Broken Access Control, CSRF, XSS, and SQL injection." },
      techs: ["Burp Suite", "DVWA", "OWASP Juice Shop", "OWASP Top 10"],
    },
    {
      title: { fr: "Test FTP sur Metasploitable 2", en: "FTP Test on Metasploitable 2" },
      description: { fr: "Énumération Nmap, test de l’accès anonyme et exploitation en laboratoire de vsFTPd 2.3.4 avec Metasploit.", en: "Used Nmap to enumerate services, tested anonymous access, and exploited vsFTPd 2.3.4 with Metasploit in an isolated lab." },
      techs: ["Nmap", "FTP", "Metasploit", "Metasploitable 2"],
    },
    {
      title: { fr: "Services réseau sous Linux", en: "Linux Network Services" },
      description: { fr: "Configuration de services FTP, SMB, Apache2 et Nginx dans un environnement Linux virtualisé.", en: "Configured FTP, SMB, Apache2, and Nginx services in a virtualized Linux environment." },
      techs: ["Linux", "FTP", "SMB", "Apache2", "Nginx"],
    },
    {
      title: { fr: "Challenges CTF", en: "CTF Challenges" },
      description: { fr: "Résolution de challenges pratiques sur TryHackMe et picoCTF/CyLab Security Academy.", en: "Solved hands-on challenges on TryHackMe and picoCTF/CyLab Security Academy." },
      techs: ["TryHackMe", "CyLab Security Academy", "Linux"],
    },
  ],
  skillLabels: {
    languages: { fr: "Langages", en: "Programming Languages" },
    frameworks: { fr: "Frameworks", en: "Frameworks" },
    databases: { fr: "Bases de données", en: "Databases" },
    api: { fr: "Réseaux et protocoles", en: "Networks and Protocols" },
    systems: { fr: "Systèmes et infrastructure", en: "Systems and Infrastructure" },
    tools: { fr: "Outils de sécurité", en: "Security Tools" },
    devtools: { fr: "Outils de développement", en: "Development Tools" },
    other: { fr: "Cybersécurité", en: "Cybersecurity" },
    ai: { fr: "Data et IA", en: "Data and AI" },
  },
  skills: {
    languages: ["C/C++", "Python", "JavaScript", "TypeScript", "Rust"],
    frameworks: ["React", "Next.js"],
    databases: ["PostgreSQL", "MySQL", "Oracle Database", "MongoDB"],
    api: ["Modèle OSI", "FTP", "SMB", "HTTP", "MQTT"],
    systems: ["Active Directory", "Virtualisation", "Linux", "Scripts Bash", "Kali Linux"],
    tools: ["Nmap", "Wireshark", "Metasploit", "Burp Suite", "John the Ripper", "Hydra", "Gobuster"],
    devtools: ["Docker", "Git", "Visual Studio Code"],
    other: ["Pentest en laboratoire", "OWASP Top 10", "Injections SQL", "XSS", "CTF"],
    ai: ["scikit-learn", "pandas", "NumPy"],
  },
  softSkills: { fr: ["Apprentissage autonome", "Travail d’équipe", "Communication", "Curiosité technique", "Résolution de problèmes"], en: ["Independent learning", "Teamwork", "Communication", "Technical curiosity", "Problem-solving"] },
  languages: { fr: ["Français · langue maternelle", "Anglais · notions"], en: ["French · native", "English · basic"] },
  interests: { fr: ["Dessin", "Modélisation 3D avec Blender", "Programmation", "CTF", "Lecture"], en: ["Drawing", "3D modeling with Blender", "Programming", "CTFs", "Reading"] },
};

export type CvHeaderOverride = Partial<{
  name: string;
  role: LocalizedText;
  location: LocalizedText;
  email: string;
  phone: string;
  portfolio: string;
  github: string;
  linkedin: string;
  tryhackme: string;
}>;

const ENABLE_CV_VARIANTS = true;
const emptySkills: CvSkillGroups = {
  languages: [],
  frameworks: [],
  databases: [],
  api: [],
  systems: [],
  tools: [],
  devtools: [],
  other: [],
  ai: [],
};

const experienceWeb: CvExperience = {
  period: { fr: "2024 - Present", en: "2024 - Present" },
  role: { fr: "Développeur Web - Projets Personnels", en: "Web Developer - Personal Projects" },
  company: { fr: "Portfolio & Projets Techniques", en: "Portfolio & Technical Projects" },
  tasks: {
    fr: [
      "Applications web modernes: Next.js, React, TypeScript avec architectures scalables",
      "Développement full-stack: APIs RESTful, authentification, bases de données SQL/NoSQL",
      "Déploiement et optimisation: Docker, CI/CD, performance et UX",
    ],
    en: [
      "Modern web apps: Next.js, React, TypeScript with scalable architecture",
      "Full-stack development: RESTful APIs, authentication, SQL/NoSQL databases",
      "Deployment & optimization: Docker, CI/CD, performance and UX",
    ],
  },
};

const experienceAcademic: CvExperience = {
  period: { fr: "2025", en: "2025" },
  role: {
    fr: "Projets académiques - développement logiciel et IoT",
    en: "Academic Projects - Software Development and IoT",
  },
  company: { fr: "Projet scolaire", en: "School Project" },
  tasks: {
    fr: [
      "Jeu de mémoire en Python avec score et stockage SQLite3",
      "Projet IoT capteur température/humidité avec collecte en temps réel",
      "Traitement et visualisation simple des données capteurs",
      "Applications pédagogiques pour la pratique des systèmes embarqués",
    ],
    en: [
      "Built a Python memory game with scoring and SQLite3 storage",
      "IoT temperature/humidity sensor project with real-time collection",
      "Processed sensor data for simple visualization",
      "Educational apps for embedded systems practice",
    ],
  },
};

const experienceGames: CvExperience = {
  period: { fr: "2025-2026", en: "2025-2026" },
  role: {
    fr: "Projet personnel - développement jeux vidéo et librairies C++",
    en: "Personal Project - Game Development and C++ Libraries",
  },
  company: { fr: "Projet individuel", en: "Individual Project" },
  tasks: {
    fr: [
      "Jeu Breakout en C++ (30 niveaux, menu, son, difficulté)",
      "Librairie C++ pour Raylib : sprites, animations, physique Box2D",
      "Renforcement des compétences en algorithmique et architecture",
      "Outils modulaires réutilisables pour jeux 2D",
    ],
    en: [
      "Breakout game in C++ (30 levels, menu, sound, difficulty)",
      "C++ library for Raylib: sprites, animations, Box2D physics",
      "Strengthened algorithms and software architecture skills",
      "Reusable modular tools for 2D game development",
    ],
  },
};

const experienceNode: CvExperience = {
  period: { fr: "2024 - Présent", en: "2024 - Present" },
  role: { fr: "Développeur Web & Backend - Projets Personnels", en: "Web & Backend Developer - Personal Projects" },
  company: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
  tasks: {
    fr: [
      "Conception d'applications web full-stack avec Node.js, Express et bases SQL/NoSQL",
      "Développement d'APIs RESTful sécurisées avec authentification JWT",
      "Intégration front-end avec React/Next.js et optimisation UX",
      "Modélisation et requêtes SQL/PostgreSQL/MySQL, gestion des relations et performances",
      "Déploiement avec Docker, CI/CD sur Vercel et environnements de test",
    ],
    en: [
      "Built full-stack web apps with Node.js, Express, and SQL/NoSQL databases",
      "Developed secure RESTful APIs with JWT authentication",
      "Front-end integration with React/Next.js and UX optimization",
      "SQL/PostgreSQL/MySQL modeling, queries, and performance tuning",
      "Deployment with Docker, CI/CD on Vercel, and test environments",
    ],
  },
};

const experienceCyber: CvExperience = {
  period: { fr: "Juin – Août 2026", en: "June – August 2026" },
  role: { fr: "Stagiaire – Développement IoT et robotique", en: "Intern – IoT and Robotics Development" },
  company: { fr: "H-FAB, laboratoire de HESTIM", en: "H-FAB, HESTIM laboratory" },
  tasks: {
    fr: [
      "Conception d'une flotte de deux robots autonomes basés sur ESP32",
      "Mise en place de la communication entre les robots et le serveur via MQTT",
      "Développement d'un serveur de dispatch pour gérer les commandes et les échanges entre composants",
      "Réalisation d'une interface web de supervision et de gestion de la flotte",
      "Prise en compte de la sécurité dans l'architecture du système",
    ],
    en: [
      "Designed a fleet of two autonomous ESP32-based robots",
      "Set up robot-to-server communication using MQTT",
      "Developed a dispatch server to manage commands and communication between components",
      "Built a web interface to monitor and manage the fleet",
      "Considered security in the system architecture",
    ],
  },
};

const webProjects: CvProject[] = [
  {
    title: { fr: "Portfolio Personnel", en: "Personal Portfolio" },
    description: {
      fr: "Site Next.js bilingue avec i18n, génération PDF du CV et design glassmorphism.",
      en: "Bilingual Next.js site with i18n, CV PDF generation, and glassmorphism design.",
    },
    techs: ["Next.js", "TypeScript", "CSS", "html2pdf.js"],
  },
  {
    title: { fr: "Plateforme E-Commerce Full Stack", en: "Full Stack E-Commerce Platform" },
    description: {
      fr: "Catalogue produits, panier et authentification avec interface responsive.",
      en: "Product catalog, cart, and authentication with responsive UI.",
    },
    techs: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    title: { fr: "QuizHub - Application Interactive", en: "QuizHub - Interactive App" },
    description: {
      fr: "Quiz dynamiques avec API Node/Express, scores et classement.",
      en: "Dynamic quizzes with Node/Express API, scores and leaderboard.",
    },
    techs: ["React", "TypeScript", "Node.js", "Express"],
  },
  {
    title: { fr: "Dashboard Analytics", en: "Analytics Dashboard" },
    description: {
      fr: "Dashboard analytics avec graphiques interactifs et mises à jour temps réel.",
      en: "Analytics dashboard with interactive charts and real-time updates.",
    },
    techs: ["React", "D3.js", "Node.js"],
  },
];

const gameProjects: CvProject[] = [
  {
    title: { fr: "Jeu de Mémoire", en: "Memory Game" },
    description: {
      fr: "Jeu Python avec score et sauvegarde SQLite3.",
      en: "Python game with scoring and SQLite3 persistence.",
    },
    techs: ["Python", "SQLite3"],
  },
  {
    title: { fr: "Jeu Breakout", en: "Breakout Game" },
    description: {
      fr: "Jeu C++ avec 30 niveaux, menu, son et difficulté.",
      en: "C++ game with 30 levels, menu, sound, and difficulty.",
    },
    techs: ["C++", "Raylib", "nlohmann/json"],
  },
];

const aiProjects: CvProject[] = [
  {
    title: { fr: "Classification d'images", en: "Image Classification" },
    description: {
      fr: "Modèle CNN pour classification d'images : data pipeline, entraînement, évaluation.",
      en: "CNN image classification: data pipeline, training, evaluation.",
    },
    techs: ["Python", "PyTorch", "NumPy"],
  },
  {
    title: { fr: "Chatbot NLP", en: "NLP Chatbot" },
    description: {
      fr: "Chatbot à intents : preprocessing, vectorisation, évaluation.",
      en: "Intent-based chatbot: preprocessing, vectorization, evaluation.",
    },
    techs: ["Python", "spaCy", "scikit-learn"],
  },
];

const nodeProjects: CvProject[] = [
  {
    title: { fr: "QuizHub", en: "QuizHub" },
    description: {
      fr: "Application de quiz avec API Node/Express, stockage des scores et classement en temps réel.",
      en: "Quiz app with Node/Express API, score storage, and real-time leaderboard.",
    },
    techs: ["Node.js", "Express", "React", "TypeScript"],
  },
  {
    title: { fr: "Dashboard Analytics", en: "Analytics Dashboard" },
    description: {
      fr: "Dashboard temps réel avec Node.js, D3.js et intégration React.",
      en: "Real-time dashboard with Node.js, D3.js, and React integration.",
    },
    techs: ["Node.js", "D3.js", "React"],
  },
  {
    title: { fr: "Plateforme E-Commerce", en: "E-Commerce Platform" },
    description: {
      fr: "Catalogue, panier et authentification avec Next.js, Node.js et bases SQL.",
      en: "Catalog, cart, and authentication with Next.js, Node.js, and SQL databases.",
    },
    techs: ["Next.js", "Node.js", "TypeScript", "PostgreSQL"],
  },
  {
    title: { fr: "Portfolio Personnel", en: "Personal Portfolio" },
    description: {
      fr: "Site Next.js bilingue avec génération PDF du CV et design glassmorphism.",
      en: "Bilingual Next.js site with CV PDF generation and glassmorphism design.",
    },
    techs: ["Next.js", "TypeScript", "CSS"],
  },
];

const cyberProjects: CvProject[] = [
  {
    title: { fr: "Home lab Active Directory", en: "Active Directory Home Lab" },
    description: {
      fr: "Domaine lab.local monté avec virt-manager/KVM : contrôleur Windows Server 2022, client Windows 10 joint au domaine et Kali Linux. Configuration d'Active Directory et DNS, utilisateurs, partage SMB et permissions NTFS. Vérification des services avec Nmap et accès avec smbclient.",
      en: "Built a lab.local domain with virt-manager/KVM: Windows Server 2022 domain controller, joined Windows 10 client, and Kali Linux. Configured Active Directory and DNS, users, an SMB share, and NTFS permissions. Checked services with Nmap and accessed the share with smbclient.",
    },
    techs: ["virt-manager / KVM", "Windows Server 2022", "Active Directory", "DNS", "SMB", "Kali Linux", "Nmap", "smbclient"],
  },
  {
    title: { fr: "Tests web avec Burp Suite, DVWA et Juice Shop", en: "Web Testing with Burp Suite, DVWA, and Juice Shop" },
    description: {
      fr: "Installation et configuration de DVWA et OWASP Juice Shop, puis utilisation de Burp Suite pour explorer et tester des failles web en laboratoire : Broken Access Control, CSRF, XSS et injections SQL, dans le cadre du Top 10 OWASP.",
      en: "Installed and configured DVWA and OWASP Juice Shop, then used Burp Suite to explore and test web vulnerabilities in a lab: Broken Access Control, CSRF, XSS, and SQL injection from the OWASP Top 10.",
    },
    techs: ["Burp Suite", "OWASP Top 10", "OWASP Juice Shop", "DVWA", "Broken Access Control", "CSRF", "Injections SQL", "XSS"],
  },
  {
    title: { fr: "Test FTP sur Metasploitable 2", en: "FTP Test on Metasploitable 2" },
    description: {
      fr: "Test en laboratoire isolé : accès FTP anonyme, identification de vsFTPd 2.3.4 (CVE-2011-2523), puis exploitation avec Metasploit après énumération Nmap. Accès root obtenu dans le lab.",
      en: "Isolated lab test: anonymous FTP access, identification of vsFTPd 2.3.4 (CVE-2011-2523), then Metasploit exploitation after Nmap enumeration. Root access obtained in the lab.",
    },
    techs: ["Metasploitable 2", "Nmap", "FTP", "vsFTPd 2.3.4", "Metasploit", "CVE-2011-2523"],
  },
  {
    title: { fr: "Configuration de services réseau sous Linux", en: "Linux Network Services Configuration" },
    description: {
      fr: "Configuration et découverte de services FTP et SMB et de serveurs web Apache2 et Nginx dans un environnement Linux virtualisé.",
      en: "Configured and explored FTP and SMB services and Apache2 and Nginx web servers in a virtualized Linux environment.",
    },
    techs: ["Linux", "FTP", "SMB", "Apache2", "Nginx", "Virtualisation"],
  },
  {
    title: { fr: "Résolution de challenges CTF", en: "CTF Challenge Practice" },
    description: {
      fr: "Résolution de challenges pratiques sur TryHackMe et CyLab Security Academy, anciennement picoCTF.",
      en: "Solved hands-on challenges on TryHackMe and CyLab Security Academy, formerly picoCTF.",
    },
    techs: ["TryHackMe", "CyLab Security Academy", "Linux", "CTF"],
  },
];

export const cvExperiencesByCategory: Record<CvCategory, CvExperience[]> = {
  general: [experienceCyber],
  web: ENABLE_CV_VARIANTS ? [experienceWeb] : [],
  ai: ENABLE_CV_VARIANTS ? [experienceAcademic] : [],
  games: ENABLE_CV_VARIANTS ? [experienceGames] : [],
  nodejs: ENABLE_CV_VARIANTS ? [experienceNode] : [],
  cyber: ENABLE_CV_VARIANTS ? [experienceCyber] : [],
};

export const cvProjectsByCategory: Record<CvCategory, CvProject[]> = {
  general: [
    {
      title: { fr: "Laboratoire Active Directory", en: "Active Directory Lab" },
      description: {
        fr: "Laboratoire Windows Server 2022 et Windows 10 : domaine lab.local, DNS, comptes utilisateurs et partages SMB avec permissions NTFS. Analyse des ports avec Nmap et vérification des accès avec smbclient.",
        en: "Windows Server 2022 and Windows 10 lab: lab.local domain, DNS, user accounts, and SMB shares with NTFS permissions. Port analysis with Nmap and access checks with smbclient.",
      },
      techs: ["Windows Server 2022", "Active Directory", "DNS", "SMB", "Kali Linux", "Nmap", "smbclient"],
    },
    {
      title: { fr: "Laboratoire de virtualisation et sécurité web", en: "Virtualization and Web Security Lab" },
      description: {
        fr: "Environnement Linux virtualisé avec services FTP et SMB, Fail2ban, DVWA et OWASP Juice Shop. Utilisation de Burp Suite pour analyser des requêtes et explorer des failles web comme Broken Access Control, CSRF, XSS et les injections SQL.",
        en: "Virtualized Linux environment with FTP and SMB services, Fail2ban, DVWA, and OWASP Juice Shop. Used Burp Suite to analyze requests and explore web vulnerabilities such as Broken Access Control, CSRF, XSS, and SQL injection.",
      },
      techs: ["Linux", "Nginx", "FTP", "SMB", "Fail2ban", "Burp Suite", "DVWA", "OWASP Juice Shop", "OWASP Top 10"],
    },
  ],
  web: ENABLE_CV_VARIANTS ? webProjects : [],
  ai: ENABLE_CV_VARIANTS ? aiProjects : [],
  games: ENABLE_CV_VARIANTS ? gameProjects : [],
  nodejs: ENABLE_CV_VARIANTS ? nodeProjects : [],
  cyber: ENABLE_CV_VARIANTS ? cyberProjects : [],
};

export const cvSkillsByCategory: Record<CvCategory, CvSkillGroups> = {
  general: {
    languages: ["C/C++", "Python", "JavaScript", "TypeScript", "Rust"],
    frameworks: ["React", "Next.js"],
    databases: ["PostgreSQL", "MySQL", "Oracle Database", "MongoDB"],
    api: ["Modèle OSI", "FTP", "SMB", "HTTP"],
    systems: ["Active Directory", "Virtualisation", "Linux", "Scripts Bash", "Kali Linux"],
    tools: ["Nmap", "Wireshark", "Metasploit", "Burp Suite", "John the Ripper", "Hydra", "Gobuster"],
    devtools: ["Docker", "Git", "Visual Studio Code"],
    other: ["Pentest", "Sécurité web", "OWASP Top 10", "Injections SQL", "XSS", "CTF TryHackMe"],
    ai: ["scikit-learn", "pandas", "NumPy"],
  },
  web: ENABLE_CV_VARIANTS
    ? {
        languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
        frameworks: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS"],
        databases: ["PostgreSQL", "MySQL", "Prisma"],
        api: [],
        systems: [],
        tools: [],
        devtools: ["Git", "Docker", "Visual Studio Code", "Vercel", "Figma"],
        other: [],
        ai: [],
      }
    : emptySkills,
  ai: ENABLE_CV_VARIANTS
    ? {
        languages: ["Python"],
        frameworks: ["PyTorch", "TensorFlow", "scikit-learn"],
        databases: ["SQLite3", "PostgreSQL"],
        api: [],
        systems: [],
        tools: ["Jupyter"],
        devtools: ["Git", "Docker", "Visual Studio Code"],
        other: [],
        ai: ["pandas", "NumPy", "Computer Vision", "NLP", "Model evaluation"],
      }
    : emptySkills,
  games: ENABLE_CV_VARIANTS
    ? {
        languages: ["C++", "Python"],
        frameworks: ["Raylib"],
        databases: [],
        api: [],
        systems: [],
        tools: [],
        devtools: ["Git", "CMake", "Visual Studio"],
        other: [],
        ai: [],
      }
    : emptySkills,
  nodejs: ENABLE_CV_VARIANTS
    ? {
        languages: ["Node.js", "TypeScript", "JavaScript", "Python", "C/C++"],
        frameworks: ["Express.js", "React", "Next.js", "Tailwind CSS"],
        databases: ["PostgreSQL", "MySQL", "Prisma"],
        api: ["REST", "JSON", "JWT", "OAuth"],
        systems: [],
        tools: [],
        devtools: ["Docker", "Git", "Visual Studio Code", "CI/CD", "Vercel"],
        other: ["Figma", "Modélisation 3D"],
        ai: [],
      }
    : emptySkills,
  cyber: ENABLE_CV_VARIANTS
    ? {
        languages: ["C/C++", "Python", "JavaScript", "TypeScript", "Rust"],
        frameworks: [],
        databases: ["PostgreSQL", "MySQL", "Oracle Database", "MongoDB"],
        api: ["Modèle OSI", "FTP", "SMB", "HTTP"],
        systems: ["Active Directory", "Virtualisation", "Linux", "Scripts Bash", "Kali Linux"],
        tools: ["Nmap", "Wireshark", "Metasploit", "Burp Suite", "John the Ripper", "Hydra", "Gobuster"],
        devtools: ["Docker", "Git", "Visual Studio Code"],
        other: ["Pentest", "Sécurité web", "OWASP Top 10", "Injections SQL", "XSS", "CTF TryHackMe"],
        ai: [],
      }
    : emptySkills,
};

export const cvProfileByCategory: Record<CvCategory, LocalizedText | null> = {
  general: {
    fr: "Étudiant en Informatique et IA à HESTIM, avec une future spécialisation en cybersécurité. Je recherche un stage de fin d'année pour mettre en pratique mes compétences en programmation, réseaux et sécurité informatique.",
    en: "Computer Science and AI student at HESTIM, planning to specialize in cybersecurity. Seeking an end-of-year internship to apply my skills in programming, networking, and information security.",
  },
  web: null,
  ai: null,
  games: null,
  nodejs: ENABLE_CV_VARIANTS
    ? {
        fr: "Étudiant en 2e année d'ingénierie informatique et IA, passionné par le développement backend, Node.js et les architectures scalables. Expérience dans la conception d'APIs RESTful, l'intégration de bases SQL/NoSQL et le déploiement d'applications web. Autonome, rigoureux et orienté résolution de problèmes, je cherche à contribuer à des projets innovants dans un environnement Agile.",
        en: "Computer science and AI engineering student focused on Node.js backend and scalable architectures. Experience designing RESTful APIs, integrating SQL/NoSQL databases, and deploying web applications. Autonomous, rigorous, and problem-solving oriented, I aim to contribute to innovative projects in an Agile environment.",
      }
    : null,
  cyber: ENABLE_CV_VARIANTS
    ? {
        fr: "Étudiant en troisième année de cycle Informatique et IA à HESTIM, avec une future spécialisation en cybersécurité. Expérience pratique en laboratoire : Active Directory, services réseau, applications web vulnérables, tests avec Burp Suite et challenges CTF.",
        en: "Third-year Computer Science and AI student at HESTIM, planning to specialize in cybersecurity. Hands-on lab experience with Active Directory, network services, vulnerable web applications, Burp Suite testing, and CTF challenges.",
      }
    : null,
};

export const cvHeaderByCategory: Record<CvCategory, CvHeaderOverride> = {
  general: {
    role: { fr: "Étudiant en Informatique & IA • Orientation Cybersécurité", en: "Computer Science & AI Student • Cybersecurity Track" },
    email: "dekenitoha097@gmail.com",
    phone: "+212 681870979",
    linkedin: "https://www.linkedin.com/in/toha-dekeni",
  },
  web: {},
  ai: {},
  games: {},
  nodejs: ENABLE_CV_VARIANTS
    ? {
        role: { fr: "Développeur Node.js / Backend", en: "Node.js / Backend Developer" },
        phone: "+212 681870979",
      }
    : {},
  cyber: ENABLE_CV_VARIANTS
    ? {
        role: { fr: "Étudiant en Informatique & IA • Cybersécurité", en: "Computer Science & AI Student • Cybersecurity" },
        phone: "+212 681870979",
      }
    : {},
};

export const cvSoftSkillsByCategory: Record<CvCategory, LocalizedList | null> = {
  general: {
    fr: [
      "Travail d'équipe",
      "Communication claire",
      "Apprentissage autonome",
      "Curiosité technique",
      "Résolution de problèmes",
    ],
    en: [
      "Teamwork",
      "Clear communication",
      "Independent learning",
      "Technical curiosity",
      "Problem-solving",
    ],
  },
  web: null,
  ai: null,
  games: null,
  nodejs: ENABLE_CV_VARIANTS
    ? {
        fr: [
          "Travail en équipe & communication",
          "Résolution de problèmes techniques",
          "Autonomie et apprentissage rapide",
          "Gestion de projets et veille technologique",
        ],
        en: [
          "Teamwork & communication",
          "Technical problem solving",
          "Autonomy and fast learning",
          "Project management and tech watch",
        ],
      }
    : null,
  cyber: ENABLE_CV_VARIANTS
    ? {
        fr: [
          "Pensée analytique & méthodologie structurée",
          "Gestion responsable de vulnérabilités",
          "Documentation technique détaillée",
          "Apprentissage autonome & pratique intensive",
          "Communication technique claire et vulgarisation",
        ],
        en: [
          "Analytical thinking & structured methodology",
          "Responsible vulnerability management",
          "Detailed technical documentation",
          "Autonomous learning & hands-on practice",
          "Clear technical communication",
        ],
      }
    : null,
};

export const cvInterestsByCategory: Record<CvCategory, LocalizedList | null> = {
  general: null,
  web: null,
  ai: null,
  games: null,
  nodejs: ENABLE_CV_VARIANTS
    ? {
        fr: [
          "Cybersécurité et IA",
          "Open source et communautés dev",
          "Design UI/UX et innovation technologique",
          "Dessin et modélisation 3D",
        ],
        en: [
          "Cybersecurity and AI",
          "Open source and dev communities",
          "UI/UX design and tech innovation",
          "Drawing and 3D modeling",
        ],
      }
    : null,
  cyber: ENABLE_CV_VARIANTS
    ? {
        fr: [
          "Dessin et modélisation 3D",
          "Programmation et CTF",
          "Lecture",
        ],
        en: [
          "Drawing and 3D modeling",
          "Programming and CTFs",
          "Reading",
        ],
      }
    : null,
};
