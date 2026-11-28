export const LINKS = {
  email: "mailto:vinayakpawar2518@gmail.com",
  linkedin: "https://www.linkedin.com/in/vinayak-pawar-7412b5386/",
  github: "https://github.com/VinayakPlawar",
  thm: "https://tryhackme.com/p/VinayakPawar",
  medium: "https://medium.com/@vinayakpawar2518",
  drive: "https://drive.google.com/drive/folders/1plOBh0gzQwIGns0SPof4NUI8CM98Q33v?usp=sharing",
  resume: "#resume-placeholder",
};

export const NAV = ["Home", "About", "Skills", "Experience", "Projects", "Certifications", "Blogs", "Contact"];

export const ROLES = ["Web Application Pentester", "VAPT and Ethical Hacking", "Digital Forensics Learner", "ML-based Threat Detection"];

export const STATS = [
  ["9.35/10", "CGPA"],
  ["5", "Certifications"],
  ["6", "Projects"],
  ["6", "Published Blogs"],
  ["CTF", "Finalist"],
];

export const SKILLS: [string, string[]][] = [
  ["Penetration Testing", ["Web App Pentesting", "VAPT", "Ethical Hacking", "Privilege Escalation", "Reconnaissance", "Subdomain Enumeration", "API Security Testing", "Exploit Development (basics)"]],
  ["Vulnerability Knowledge", ["OWASP Top 10 (SQLi, XSS, IDOR, CSRF, SSRF, XXE)", "CVE/CVSS Scoring", "Bug Hunting", "Responsible Disclosure"]],
  ["Digital Forensics and IR", ["Digital Forensics (foundational)", "Cyber Investigations", "Incident Logging and Response", "Forensic Report Writing", "Network Traffic Analysis"]],
  ["Tools and Platforms", ["Burp Suite", "Nmap", "Wireshark", "Metasploit (basics)", "Gobuster/Dirb", "Kali Linux", "HackTheBox", "TryHackMe", "PortSwigger Web Security Academy"]],
  ["Programming and ML", ["Python", "Bash", "C", "SQL", "Git", "scikit-learn", "Pandas", "NumPy", "SQLite", "PySide6"]],
  ["Frameworks and Networking", ["OWASP Testing Guide", "ISO/IEC 27001", "ISMS", "TCP/IP", "HTTP/HTTPS", "DNS", "Packet Inspection", "Security Report Writing"]],
];

export const EXPERIENCE = [
  {
    role: "Intern - Cyber Security and Foundational Digital Forensics",
    org: "Cyber-I Consultancy Services",
    date: "Since 10 October 2026",
    ongoing: true,
    points: [
      "Gaining practical, hands-on exposure in cybersecurity, digital forensics, cyber investigations and vulnerability assessment under the guidance of experienced professionals.",
      "Contributing to research, documentation and client support assignments.",
      "Handling client information, documents and materials with strict confidentiality and professional integrity.",
    ],
  },
  {
    role: "Cyber Security Intern",
    org: "Secured Bharat, Navi Mumbai",
    date: "Feb 2026 to Jun 2026",
    ongoing: false,
    points: [
      "Conducted web application penetration tests and vulnerability assessments aligned with OWASP Top 10, documenting flaws such as SQLi, XSS and misconfigurations across 3 target applications.",
      "Performed reconnaissance and enumeration using Nmap, Burp Suite and manual techniques; produced structured VAPT reports with risk ratings (Critical/High/Medium/Low) and remediation guidance.",
      "Analyzed network traffic with Wireshark on Kali Linux, identifying anomalous patterns in lab simulations and CTF challenges.",
      "Gained hands-on experience in ethical hacking methodology, privilege escalation concepts and professional security documentation.",
    ],
  },
];

export const PROJECTS = [
  { title: "RansomShield (Ransom AI), AI-Based Ransomware Detection and Defense System", featured: true, desc: "Python/PySide6 desktop app that monitors file-system activity (Watchdog) and processes (psutil) and flags ransomware-like behaviour with a Random Forest classifier (100 trees). 11 behavioural features per 10-second window mapped to Safe, Suspicious, High-Risk and Critical levels, with user-confirmed process termination, SQLite incident logging, whitelist management and automated PDF forensic reports.", tags: ["Python", "scikit-learn", "PySide6", "Watchdog", "psutil", "SQLite", "ReportLab"], url: "https://github.com/VinayakPlawar/RansomAi" },
  { title: "FairSight, AI Bias Detection and Mitigation", desc: "A tool to detect and reduce bias in machine learning models.", tags: ["Python", "Machine Learning"], url: "https://github.com/VinayakPlawar/Fairsight" },
  { title: "Network Packet Analyzer", desc: "Python and Scapy tool that captures and inspects live packets, parsing TCP/IP, HTTP and DNS traffic with protocol and IP filtering to surface anomalous traffic.", tags: ["Python", "Scapy", "Networking"], url: "https://github.com/VinayakPlawar/Network-Packet-Analyzer-using-Scapy" },
  { title: "Password Complexity Checker", desc: "Python GUI app that evaluates password strength against complexity rules.", tags: ["Python", "GUI"], url: "https://github.com/VinayakPlawar/-Password-Complexity-Checker-Python-GUI-" },
  { title: "Image Encryption Tool", desc: "Python GUI app to encrypt and decrypt images.", tags: ["Python", "Cryptography", "GUI"], url: "https://github.com/VinayakPlawar/-Image-Encryption-Tool-Python-GUI-" },
  { title: "Simple Key Logger", desc: "Educational keystroke logging project built to understand how such malware works and how to defend against it.", tags: ["Python", "Security Research"], url: "https://github.com/VinayakPlawar/-Simple-Key-Logger-" },
];

export const CERTS = [
  ["AI Security Learning Path", "TryHackMe", "Aug 2026"],
  ["Junior Pentester (Jr Penetration Tester) Learning Path", "TryHackMe", "Aug 2026"],
  ["Certified LLM Security Professional (CLLMSP)", "Red Team Leaders", "Jun 2026"],
  ["ISO/IEC 27001:2022 Lead Auditor", "Mastermind Assurance", "Dec 2025"],
  ["Certified Cybersecurity Educator Professional (CCEP)", "Red Team Leaders", "Nov 2024"],
];

const M = "https://medium.com/@vinayakpawar2518/";
export const BLOGS = [
  ["Search Skills Walkthrough", M + "search-skills-walkthrough-a4161f1db5a0"],
  ["Guided Pentest Web Walkthrough", M + "guided-pentest-web-walkthrough-3cbb2253ad36"],
  ["Dive into Pentesting Walkthrough", M + "dive-into-pentesting-walkthrough-29a0d7586191"],
  ["Broken Authentication", M + "broken-authentication-f36aeaf371eb"],
  ["Basic Vulnerability Identification Techniques", M + "basic-vulnerability-identification-techniques-db209836a43b"],
  ["Mobile Application Security", M + "mobile-application-security-e3e8398de77a"],
];

export const ACHIEVEMENTS = [
  "CTF finalist in multiple competitions (web exploitation, binary analysis, cryptography)",
  "Admin Team Member, OWASP Student Chapter, SIES GST",
  "1st Prize PPT Presentation and 2nd Prize Elocution in inter-college competitions",
];
