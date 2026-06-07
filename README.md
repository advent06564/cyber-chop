# 🔐 Cybersecurity Skills Challenger: Kali Linux Edition

> **Your accelerated path from zero to cybersecurity practitioner — powered by AI**

---

## 📋 Course Overview

This course synthesizes the best free resources from **SANS Institute**, **Offensive Security (Kali Linux)**, and modern **AI-assisted learning** into a single, beginner-friendly curriculum. Every module follows a proven cycle:

```
🧠 THEORY (Understand) → 🔨 PRACTICE (Do) → 🤖 AI ACCELERATION (Speed Up)
```

---

## 🎯 Who Is This For?

| Profile | Pre-Requisites | Outcome |
|---------|---------------|---------|
| **Absolute Beginner** | Basic computer literacy | Junior SOC Analyst / IT Security foundation |
| **IT Professional** | Networking + OS basics | Penetration Tester / Security Engineer |
| **Developer** | Coding experience | Application Security Engineer |
| **Career Changer** | Any professional background | Cybersecurity Generalist |

---

## 🗺️ Course Roadmap

```
MODULE 01 ─── Foundations & Pre-Requisites
  ├─ Linux Basics, Networking, Scripting
  ├─ Setting up Kali Linux (VM/Cloud/Live USB)
  └─ The Hacker Mindset & Ethics

MODULE 02 ─── Information Gathering (Reconnaissance)
  ├─ Passive Recon: OSINT, DNS, WHOIS
  ├─ Active Recon: Nmap, Port Scanning, Service Enumeration
  └─ AI Tools: Automated recon scripting

MODULE 03 ─── Vulnerability Analysis
  ├─ Vulnerability Scanning (Nessus, OpenVAS, Nikto)
  ├─ CVE Research & Risk Prioritization
  └─ AI-Assisted Vulnerability Triage

MODULE 04 ─── Web Application Security
  ├─ OWASP Top 10 Deep Dive
  ├─ Burp Suite, SQLMap, XSS, CSRF
  └─ AI for Web App Pentesting

MODULE 05 ─── Exploitation & Post-Exploitation
  ├─ Metasploit Framework Mastery
  ├─ Privilege Escalation, Pivoting, Persistence
  └─ AI-Generated Payloads & Scripts

MODULE 06 ─── Password & Wireless Attacks
  ├─ Hash Cracking (John, Hashcat)
  ├─ Wi-Fi Security (Aircrack-ng, Wifite)
  └─ AI Wordlist Generation

MODULE 07 ─── Network Defense, Forensics & Reporting
  ├─ Wireshark, Network Forensics
  ├─ Digital Forensics (Autopsy, Volatility)
  ├─ Professional Pentest Report Writing
  └─ AI Report Generation

MODULE 08 ─── Soft Skills & Career Acceleration
  ├─ Communication, Critical Thinking, Ethics
  ├─ SANS Soft Skills Framework
  └─ AI as Your Career Coach

MODULE 09 ─── Learning Paths by Budget
  ├─ 🆓 Free Path ($0)
  ├─ 💰 Low-Cost Path (<$300)
  └─ 🚀 Professional Path ($1,000+)

🏴 APPENDIX ── CTF Challenge Arena (21 Challenges)
  ├─ 7 Beginner Challenges (100 pts each)
  ├─ 7 Intermediate Challenges (250 pts each)
  └─ 7 Advanced Challenges (500 pts each)
     Max Score: 8,050 pts — 5 Ranks from Script Kiddie to Red Team Operator
```

---

## 🤖 The AI Advantage

Every module includes:
- **ChatGPT/Claude prompts** for concept explanation
- **AI tools** that automate repetitive tasks
- **Prompt libraries** for CTF challenges
- **AI report generation** shortcuts

---

## 📚 Key Resources Used

| Resource | Provider | Cost |
|----------|----------|------|
| [Kali Linux Revealed (PEN-103)](https://www.offsec.com/kali-training/) | OffSec | **Free** |
| [Metasploit Unleashed](https://www.offsec.com/metasploit-unleashed/) | OffSec | **Free** |
| [SANS Cyber Aces](https://www.cyberaces.org/) | SANS | **Free** |
| [SANS Security Resources](https://www.sans.org/security-resources/) | SANS | **Free** |
| [TryHackMe](https://tryhackme.com) | Community | Free/Paid |
| [Hack The Box](https://hackthebox.com) | Community | Free/Paid |
| [OWASP Top 10](https://owasp.org/www-project-top-ten/) | OWASP | **Free** |
| [CTF Challenge Arena (21 Challenges)](./modules/appendix-ctf-challenges.md) | This Course | **Free** |

---

## 🏴 CTF Challenge Arena

Test your skills with **21 hands-on Capture The Flag challenges** aligned to every module:

| Level | Count | Points Each | Total |
|-------|-------|-------------|-------|
| 🌱 Beginner | 7 | 100 | 700 |
| ⚔️ Intermediate | 7 | 250 | 1,750 |
| 💀 Advanced | 7 | 500 | 3,500 |
| **TOTAL** | **21** | — | **8,050** |

Each challenge includes: scenario, objectives, environment setup, 4 progressive hints, and full solution paths.

👉 **[Enter the CTF Arena →](./modules/appendix-ctf-challenges.md)**

---

## ⚡ Quick Start

```bash
# 1. Download Kali Linux VM
# https://www.kali.org/get-kali/#kali-virtual-machines

# 2. Install VirtualBox (free)
# https://www.virtualbox.org/

# 3. Import Kali VM and boot up

# 4. Update everything
sudo apt update && sudo apt upgrade -y

# 5. Start Module 01!
```

---

## ⚠️ Legal & Ethical Notice

**All tools and techniques in this course are for educational purposes and authorized testing ONLY.**
Unauthorized access to computer systems is illegal. Always obtain written permission before testing.
Follow the [Offensive Security Code of Ethics](https://www.offensive-security.com/legal/).

---

> *"The only way to defend is to understand the attack."* — Offensive Security Motto

**Course Version:** 1.0 | **Last Updated:** June 2026

---

## 🌐 Hosted Website

A fully responsive, dark-mode website version of this course is available in the `web/` directory.

**One-click deploy to GitHub Pages:**

```bash
# 1. Create a GitHub repo (e.g., cyber-skills)
# 2. Run the deploy script:
./deploy.sh git@github.com:YOUR_USERNAME/YOUR_REPO.git

# Your site will be live at:
# https://YOUR_USERNAME.github.io/YOUR_REPO
```

**Website features:** Dark/light mode, responsive (mobile-ready), print-friendly, interactive quizzes, progress tracking with localStorage, CTF challenge arena, AI prompt library.

---

## 📁 File Structure

```
cybersecurity-kali-course/
├── README.md                  ← Course overview (you are here)
├── deploy.sh                  ← GitHub Pages deployment script
├── modules/                   ← Markdown modules (11 files)
│   ├── module-01-foundations.md
│   ├── ... (02 through 09)
│   ├── ai-prompt-library.md
│   ├── appendix-ctf-challenges.md
│   └── appendix-quizzes.md
└── web/                       ← Hostable website (16 files)
    ├── index.html             ← Course home page
    ├── 404.html               ← Custom 404 page
    ├── .nojekyll              ← Disable Jekyll on GitHub Pages
    ├── print.html             ← One-click PDF export
    ├── css/style.css          ← Responsive stylesheet
    ├── js/
    │   ├── app.js             ← Theme, nav, search, copy
    │   └── progress.js        ← Progress tracking engine
    └── modules/               ← 13 HTML module pages
```
