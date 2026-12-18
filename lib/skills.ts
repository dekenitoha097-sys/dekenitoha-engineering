export interface PortfolioSkill {
  name: string;
  nameEn?: string;
  devicon?: string;
  iconSrc?: string;
}

export interface PortfolioSkillCategory {
  key: "languages" | "frameworks" | "networks" | "systems" | "databases" | "cybersecurity" | "tools" | "devtools" | "ai" | "softskills";
  skills: PortfolioSkill[];
}

// Keep this catalog aligned with the skills listed in the CV.
const skillCategories: PortfolioSkillCategory[] = [
  {
    key: "languages",
    skills: [
      { name: "C/C++", devicon: "devicon-cplusplus-plain colored" },
      { name: "Python", devicon: "devicon-python-plain colored" },
      { name: "JavaScript", devicon: "devicon-javascript-plain colored" },
      { name: "TypeScript", devicon: "devicon-typescript-plain colored" },
      { name: "Rust", devicon: "devicon-rust-original" },
    ],
  },
  {
    key: "frameworks",
    skills: [
      { name: "React", devicon: "devicon-react-original colored" },
      { name: "Next.js", devicon: "devicon-nextjs-plain" },
    ],
  },
  {
    key: "networks",
    skills: [
      { name: "Modèle OSI", nameEn: "OSI Model" },
      { name: "FTP" },
      { name: "SMB" },
      { name: "HTTP" },
    ],
  },
  {
    key: "systems",
    skills: [
      { name: "Active Directory", devicon: "devicon-windows8-plain colored" },
      { name: "Virtualisation", nameEn: "Virtualization" },
      { name: "Linux", devicon: "devicon-linux-plain" },
      { name: "Scripts Bash", nameEn: "Bash Scripts", devicon: "devicon-bash-plain" },
    ],
  },
  {
    key: "databases",
    skills: [
      { name: "PostgreSQL", devicon: "devicon-postgresql-plain colored" },
      { name: "MySQL", devicon: "devicon-mysql-plain colored" },
      { name: "Oracle Database", devicon: "devicon-oracle-original colored" },
      { name: "MongoDB", devicon: "devicon-mongodb-plain colored" },
    ],
  },
  {
    key: "cybersecurity",
    skills: [
      { name: "Pentest", nameEn: "Penetration Testing" },
      { name: "Sécurité web", nameEn: "Web Security" },
      { name: "OWASP Top 10" },
      { name: "Injections SQL", nameEn: "SQL Injection" },
      { name: "XSS" },
      { name: "CTF sur TryHackMe", nameEn: "TryHackMe CTFs" },
    ],
  },
  {
    key: "tools",
    skills: [
      { name: "Nmap", iconSrc: "/tool-icons/nmap.png" },
      { name: "Wireshark", iconSrc: "/tool-icons/wireshark.svg" },
      { name: "Metasploit", iconSrc: "/tool-icons/metasploit.svg" },
      { name: "Burp Suite", devicon: "devicon-burpsuite-plain colored" },
      { name: "Kali Linux", devicon: "devicon-kalilinux-plain colored" },
      { name: "John the Ripper" },
      { name: "Hydra" },
      { name: "Gobuster" },
    ],
  },
  {
    key: "devtools",
    skills: [
      { name: "Docker", devicon: "devicon-docker-plain colored" },
      { name: "Git", devicon: "devicon-git-plain colored" },
      { name: "Visual Studio Code", devicon: "devicon-vscode-plain colored" },
    ],
  },
  {
    key: "ai",
    skills: [
      { name: "scikit-learn", devicon: "devicon-scikitlearn-plain colored" },
      { name: "pandas", devicon: "devicon-pandas-plain colored" },
      { name: "NumPy", devicon: "devicon-numpy-plain colored" },
    ],
  },
  {
    key: "softskills",
    skills: [
      { name: "Apprentissage autonome", nameEn: "Independent learning" },
      { name: "Travail d'équipe", nameEn: "Teamwork" },
      { name: "Communication" },
      { name: "Curiosité technique", nameEn: "Technical curiosity" },
      { name: "Résolution de problèmes", nameEn: "Problem-solving" },
    ],
  },
];

const featuredCategoryOrder = ["cybersecurity", "tools"];

export const portfolioSkillCategories = [...skillCategories].sort((a, b) => {
  const aOrder = featuredCategoryOrder.indexOf(a.key);
  const bOrder = featuredCategoryOrder.indexOf(b.key);
  return (aOrder === -1 ? featuredCategoryOrder.length : aOrder)
    - (bOrder === -1 ? featuredCategoryOrder.length : bOrder);
});
