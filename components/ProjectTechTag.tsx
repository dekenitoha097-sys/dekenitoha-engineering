import {
  Database,
  Network,
  Server,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const deviconByTech: Record<string, string> = {
  "C/C++": "devicon-cplusplus-plain colored",
  C: "devicon-c-plain colored",
  "C++": "devicon-cplusplus-plain colored",
  Python: "devicon-python-plain colored",
  JavaScript: "devicon-javascript-plain colored",
  TypeScript: "devicon-typescript-plain colored",
  Rust: "devicon-rust-original",
  React: "devicon-react-original colored",
  "Next.js": "devicon-nextjs-plain",
  "Node.js": "devicon-nodejs-plain colored",
  Express: "devicon-express-original",
  "Tailwind CSS": "devicon-tailwindcss-plain colored",
  Tailwind: "devicon-tailwindcss-plain colored",
  MySQL: "devicon-mysql-plain colored",
  PostgreSQL: "devicon-postgresql-plain colored",
  MongoDB: "devicon-mongodb-plain colored",
  "Oracle Database": "devicon-oracle-original colored",
  SQLite3: "devicon-sqlite-plain colored",
  Linux: "devicon-linux-plain",
  "Kali Linux": "devicon-kalilinux-plain colored",
  "Windows Server 2022": "devicon-windows8-plain colored",
  "Windows 10": "devicon-windows8-plain colored",
  "Active Directory": "devicon-windows8-plain colored",
  Nginx: "devicon-nginx-original colored",
  Burp: "devicon-burpsuite-plain colored",
  "Burp Suite": "devicon-burpsuite-plain colored",
};

const genericIconByTech: Record<string, LucideIcon> = {
  FTP: Network,
  SMB: Network,
  HTTP: Network,
  DNS: Network,
  MQTT: Network,
  Nmap: Network,
  Wireshark: Network,
  smbclient: Network,
  "Modèle OSI": Network,
  "CVE-2011-2523": ShieldCheck,
  "OWASP Top 10": ShieldCheck,
  "Broken Access Control": ShieldCheck,
  CSRF: ShieldCheck,
  XSS: ShieldCheck,
  "Injections SQL": Database,
  "Metasploitable 2": ShieldCheck,
  Metasploit: ShieldCheck,
  "John the Ripper": Wrench,
  Hydra: Wrench,
  Virtualisation: Server,
  "virt-manager / KVM": Server,
  DVWA: ShieldCheck,
  "OWASP Juice Shop": ShieldCheck,
  "CyLab Security Academy": ShieldCheck,
  TryHackMe: ShieldCheck,
  CTF: ShieldCheck,
};

export default function ProjectTechTag({ tech, className }: { tech: string; className: string }) {
  const devicon = deviconByTech[tech];
  const Icon = genericIconByTech[tech] ?? Wrench;

  return (
    <span className={`${className} tech-tag`}>
      {devicon ? (
        <i className={`${devicon} tech-tag-icon`} aria-hidden="true" />
      ) : (
        <Icon className="tech-tag-icon" aria-hidden="true" />
      )}
      {tech}
    </span>
  );
}
