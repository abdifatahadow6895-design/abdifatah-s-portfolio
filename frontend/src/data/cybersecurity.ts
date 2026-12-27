export type LearningStatus = "completed" | "in-progress" | "upcoming";

export interface CyberTopic {
  id: string;
  title: string;
  status: LearningStatus;
  summary: string;
  labs?: string;
  tools?: string[];
  notes?: string;
  github?: string;
  image?: string;
  imageAlt?: string;
}

export const cybersecuritySectionIntro =
  "Structured self-study and hands-on labs in ethical hacking, networking, and web security — building practical skills alongside full-stack development.";

export const cyberTopics: CyberTopic[] = [
  {
    id: "cyber-fundamentals",
    title: "Cybersecurity Fundamentals",
    status: "completed",
    summary: "Core security concepts: CIA triad, threat landscape, defense in depth, and secure computing habits.",
    labs: "Security mindset exercises, identifying assets and threats, basic hardening checklists on lab VMs.",
    tools: ["VirtualBox", "Ubuntu", "Browser dev tools"],
    notes: "Foundation for all follow-on security topics.",
  },
  {
    id: "networking-fundamentals",
    title: "Networking Fundamentals",
    status: "completed",
    summary: "OSI/TCP-IP models, subnetting, routing basics, and how data moves across networks.",
    labs: "IP addressing practice, ping/traceroute analysis, DNS lookup exercises, packet inspection basics.",
    tools: ["Wireshark", "ping", "traceroute", "nslookup"],
  },
  {
    id: "linux-fundamentals",
    title: "Linux Fundamentals",
    status: "completed",
    summary: "Command line navigation, permissions, processes, services, and scripting basics on Linux.",
    labs: "File system labs, user/group permissions, process management, and bash scripting drills on Ubuntu and WSL.",
    tools: ["Ubuntu", "WSL", "Bash", "SSH"],
  },
  {
    id: "ethical-hacking-fundamentals",
    title: "Ethical Hacking Fundamentals",
    status: "completed",
    summary: "Legal scope, reconnaissance, scanning, and introductory exploitation in controlled lab environments.",
    labs: "Recon and scanning on intentionally vulnerable targets; documenting findings in a structured report format.",
    tools: ["Kali Linux", "Nmap", "Nikto"],
  },
  {
    id: "web-app-security-fundamentals",
    title: "Web Application Security Fundamentals",
    status: "completed",
    summary: "OWASP Top 10 awareness, common web vulns (injection, XSS, broken access control), and secure coding habits.",
    labs: "Deliberate practice on DVWA and similar lab apps; intercepting requests and validating fixes.",
    tools: ["Burp Suite Community", "OWASP ZAP", "Browser dev tools", "Postman"],
    notes: "Complements full-stack development with defensive and offensive web perspectives.",
  },
  {
    id: "pentest-methodology",
    title: "Penetration Testing Methodology",
    status: "in-progress",
    summary: "End-to-end engagement workflow: scoping, recon, exploitation, post-exploitation, and reporting.",
    labs: "Multi-phase lab engagements applying PTES-style phases; ongoing report writing practice.",
    tools: ["Kali Linux", "Nmap", "Metasploit", "Burp Suite"],
    notes: "Currently deepening hands-on practice and formal reporting skills.",
  },
  {
    id: "soc-operations",
    title: "SOC Operations",
    status: "upcoming",
    summary: "Security operations center roles, alerting workflows, and triage fundamentals.",
  },
  {
    id: "siem-logs",
    title: "SIEM and Log Analysis",
    status: "upcoming",
    summary: "Centralized logging, correlation rules, and investigative search across security events.",
  },
  {
    id: "incident-response",
    title: "Incident Response",
    status: "upcoming",
    summary: "Detection, containment, eradication, recovery, and lessons learned after security incidents.",
  },
  {
    id: "digital-forensics",
    title: "Digital Forensics",
    status: "upcoming",
    summary: "Evidence handling, disk and memory analysis basics, and chain of custody.",
  },
  {
    id: "cloud-security",
    title: "Cloud Security",
    status: "upcoming",
    summary: "Shared responsibility model, IAM, storage security, and cloud-native monitoring.",
  },
  {
    id: "network-defense",
    title: "Network Defense and Monitoring",
    status: "upcoming",
    summary: "Firewalls, IDS/IPS concepts, network segmentation, and continuous monitoring.",
  },
  {
    id: "python-cyber",
    title: "Python for Cybersecurity",
    status: "upcoming",
    summary: "Scripting for automation, parsing logs, and lightweight security tooling.",
  },
  {
    id: "threat-intel",
    title: "Threat Intelligence",
    status: "upcoming",
    summary: "IOC tracking, threat actor TTPs, and applying intelligence to detection.",
  },
  {
    id: "security-architecture",
    title: "Security Architecture and Risk Management",
    status: "upcoming",
    summary: "Risk assessments, control frameworks, and designing resilient systems.",
  },
];

export const cyberStatusSections: { status: LearningStatus; heading: string }[] = [
  { status: "completed", heading: "Completed" },
  { status: "in-progress", heading: "In Progress" },
  { status: "upcoming", heading: "Upcoming" },
];