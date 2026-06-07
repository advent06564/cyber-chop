# 🎯 AI Prompt Library: Cybersecurity Learning Accelerator

> **Save this page.** These prompts are your force multiplier for every module.

---

## 📋 How to Use This Library

```
1. FIND your use case below
2. COPY the prompt template
3. CUSTOMIZE [BRACKETED TEXT] with your specific details
4. PASTE into ChatGPT, Claude, or your preferred LLM
5. ITERATE — follow up with "Explain that differently" or "Give me more examples"
```

---

## 🧠 Concept Explanation Prompts

### Explain Like I'm Five

```
Explain [CONCEPT] to me like I'm 12 years old. Use a simple 
real-world analogy. Then explain it at an intermediate level 
for someone studying cybersecurity.
```

### Socratic Tutor Mode

```
I want to learn [TOPIC]. Act as my Socratic tutor. Break it down 
into 5 steps. After each step, ask me a question to check my 
understanding before moving on. If I get it wrong, explain why 
and try a different approach.
```

### Compare & Contrast

```
Compare [TOOL A] and [TOOL B] in a table:
- Primary purpose
- When to use each
- Key features
- Learning curve (1-10)
- Best for beginners? (yes/no)
- Limitation of each
- Real-world example command for each
```

### First Principles Breakdown

```
Break down [COMPLEX CYBERSECURITY CONCEPT] from first principles.
What is the FUNDAMENTAL problem it solves? 
What would happen if this didn't exist?
Build up the explanation from the absolute basics.
```

---

## 🔍 Reconnaissance & OSINT Prompts

### Nmap Output Decoder

```
You are a penetration tester. Analyze this Nmap output and provide:
1. What each open service is and what it does
2. Which services are suspicious or unusual
3. Based on the OS and service versions, what vulnerabilities 
   should I investigate first?
4. What my next 3 recon steps should be
5. Any services I should probe more carefully

[PASTE NMAP OUTPUT]
```

### OSINT Checklist Generator

```
Create a comprehensive OSINT checklist for investigating [COMPANY/DOMAIN].
Include steps for:
- Domain intelligence (WHOIS, DNS, subdomains)
- Technology stack identification
- Employee discovery (non-invasive)
- Cloud storage discovery (S3, Azure Blobs, GCP Buckets)
- Code repository search (GitHub, GitLab, Bitbucket)
- Social media analysis
- Historical data (Wayback Machine)
- Dark web mentions (for awareness)

For each step, provide the exact tool/command to use.
```

---

## 💉 Exploitation & Pentesting Prompts

### Vulnerability to Exploit Path

```
I found [SERVICE/VERSION] on [PORT] during a penetration test.
Based on this, provide:
1. All known vulnerabilities for this specific version
2. The most reliable Metasploit module to try (with exact module path)
3. A manual exploitation method (without Metasploit)
4. Prerequisites I need (credentials? specific config?)
5. What I should check if the exploit fails
```

### Privilege Escalation Strategy

```
I have a low-privilege shell on a [Linux/Windows] system. Here's what I know:

OS: [uname -a / systeminfo output]
Current User: [whoami / id]
Groups: [id / whoami /groups]
Sudo/Runas: [sudo -l / whoami /priv]
SUID Files (Linux): [find / -perm -4000 output]
Scheduled Tasks: [crontab / schtasks output]
Running Processes: [ps aux / tasklist output]
Network: [netstat -tulpn output]

1. What are my top 3 privilege escalation paths?
2. For each, give me the exact commands to try
3. What tools should I download to the target? (LinPEAS, WinPEAS, etc.)
4. Which escalation path is most likely to succeed and why?
```

### Payload Crafting Assistant

```
Generate the command/code for these payloads:

Scenario: I need a [reverse shell/bind shell/web shell] for:
- Target OS: [Linux/Windows/macOS]
- Constraints: [no netcat/limited chars/firewall/AV present]
- Connection: My IP is [IP], listening on port [PORT]

Provide in order of reliability:
1. The simplest working payload
2. A stealthier version
3. A one-liner version (if different)
4. The Metasploit/meterpreter equivalent
```

### Metasploit Module Finder

```
Based on this service scan, find Metasploit exploit modules:

Scan Results:
[PASTE NMAP SERVICE VERSION SCAN]

For each exploitable service:
1. Exact `use exploit/...` path
2. Required options: `set RHOSTS, LHOST, etc.`
3. Recommended payload
4. Expected result (shell type, privilege level)
5. Success rate (reliable/needs tweaking/rarely works)

Rank them from most likely to least likely to work.
```

---

## 🕸️ Web Application Prompts

### HTTP Request Analysis

```
I intercepted this HTTP request in Burp Suite:

[PASTE REQUEST]

Analyze it for security testing:
1. Identify ALL parameters that could be injection points
2. What OWASP Top 10 categories should I test for?
3. Interesting headers and what they reveal
4. What payloads should I try for each parameter?
5. How the session/cookie handling looks
6. Any authentication/authorization concerns
```

### Payload Library Generator

```
Generate 20 [SQLi/XSS/Command Injection/XXE/SSRF] payloads:
- Include variants for different contexts (attribute, script tag, URL, etc.)
- Include WAF bypass techniques
- Include blind/time-based variants if applicable
- For XSS: include cookie-stealing, keylogging, and DOM manipulation payloads
- For SQLi: include MySQL, PostgreSQL, MSSQL, and Oracle variants

Format each with: payload | context it works in | expected result
```

### API Security Test Plan

```
I need to test a REST API for security vulnerabilities. 
Create a test plan covering:
1. Authentication testing (JWT analysis, token manipulation)
2. Authorization testing (IDOR, role escalation)
3. Input validation (SQLi, XSS, command injection in JSON/XML)
4. Rate limiting checks
5. API-specific vulnerabilities (mass assignment, GraphQL injection)
6. Tools I should use (Postman, Burp, ZAP, specific extensions)

For each test case, provide the exact request/method to try.
```

---

## 🔐 Password & Hash Prompts

### Hash Identification & Cracking

```
Identify this hash and provide cracking strategy:
Hash: [PASTE HASH]

1. What hash type is this? (be specific: MD5, SHA1, SHA256, bcrypt, NTLM, Kerberos, etc.)
2. Hashcat mode number (-m X)
3. Hashcat command with recommended attack mode and wordlist
4. John the Ripper command (if different)
5. Is this hash salted? How can I tell?
6. Estimated cracking time on a single RTX 3080
7. Online lookup possible? (rainbow tables, crackstation)
```

### Custom Wordlist Generator

```
Generate a targeted wordlist for:
- Company: [NAME], industry: [INDUSTRY]
- Location: [CITY, STATE/COUNTRY]
- Founded: [YEAR]
- Products: [PRODUCT NAMES]
- Key people: [NAMES]

Include:
1. Company name variations (full, abbreviation, camelCase)
2. Product names + years
3. Location + numbers
4. Seasons + years (Summer2024!, Winter2025!)
5. Common password patterns for this industry
6. Local sports teams and cultural references
7. Leetspeak versions of key words

Output: one password per line.
```

---

## 📊 Analysis & Reporting Prompts

### Scanner Output Triage

```
Analyze this vulnerability scanner output. Prioritize findings:
[PASTE SCANNER OUTPUT]

1. Group by CVSS: Critical (9.0+), High (7.0-8.9), Medium (4.0-6.9), Low (<4.0)
2. Identify likely FALSE POSITIVES (explain why)
3. Top 3 findings to fix TODAY
4. Findings that are noise/distractions
5. What's missing — vulnerabilities the scanner probably missed
```

### Professional Finding Writer

```
Transform these raw notes into a professional pentest finding:

Vulnerability: [BRIEF DESCRIPTION]
Technical Details: [RAW COMMAND OUTPUT, SCREENSHOTS DESCRIPTION]
CVSS Score: [SCORE IF KNOWN]

Create:
1. EXECUTIVE SUMMARY (2 sentences for non-technical management)
2. TECHNICAL DESCRIPTION (detailed, for IT team)
3. BUSINESS IMPACT (what's the worst that could happen?)
4. STEP-BY-STEP REPRODUCTION (so the client can verify)
5. REMEDIATION (specific, actionable steps with commands/configs)
6. REFERENCES (CVE, OWASP, vendor advisory links)
```

### Pentest Report Outline

```
I've completed a penetration test of [CLIENT TYPE]. 
Create a comprehensive report outline following the SANS methodology:

1. Executive Summary structure
2. Methodology section (what I did, tools, scope, limitations)
3. Finding format (use a template for each finding)
4. Risk rating methodology (CVSS-based)
5. Appendices structure

Also include boilerplate language for:
- Scope disclaimer
- Testing limitations
- Confidentiality notice
```

---

## 🎓 Learning & Study Prompts

### Personalized Study Plan

```
Create a [X]-week study plan for learning [TOPIC/SKILL] in cybersecurity.

My background:
- Current knowledge: [BEGINNER/INTERMEDIATE/ADVANCED or list specifics]
- Time available: [X] hours per day, [Y] days per week
- Learning style: [VIDEOS/READING/HANDS-ON/MIX]
- Goal: [PASS EXAM/LEARN SKILL/GET JOB]
- Budget: [FREE/$X]

Include:
- Daily topics with specific resources (links/videos/chapters)
- Hands-on lab exercises for each week
- Checkpoints to test understanding
- AI prompts I should use at each stage
```

### Knowledge Gap Analyzer

```
Test my knowledge of [CYBERSECURITY TOPIC]. 
Ask me 10 questions starting easy and getting harder.
After each answer:
- Tell me if I'm right
- If wrong, explain the correct answer
- Note any related concepts I should also study

At the end, give me a score and a personalized study plan 
for my weak areas.
```

### CTF Challenge Coach

```
I'm stuck on this CTF challenge. DON'T give me the solution. 
Instead, act as a coach:

Challenge: [DESCRIPTION]
What I've tried: [LIST FAILED ATTEMPTS]

1. Ask me 3 leading questions that might point me in the right direction
2. Suggest 2 tools or techniques I haven't mentioned
3. Give me a hint that narrows the problem space without solving it
4. If I'm still stuck after this, give me a bigger hint
```

---

## 💼 Career & Soft Skills Prompts

### Resume Tailoring

```
Rewrite my resume bullets for a [JOB TITLE] position at [COMPANY TYPE].

Current bullets:
[PASTE YOUR CURRENT RESUME BULLETS]

Make them:
- Quantifiable (add metrics where logical)
- Action-oriented (led, built, discovered, automated)
- Relevant to cybersecurity
- ATS-friendly (include keywords from job descriptions)

Also suggest 3 projects I should build based on the job description.
```

### Mock Interview

```
You're a senior [ROLE] interviewing me for a [POSITION] role.
Conduct a full mock interview:
1. Start with "Tell me about yourself"
2. Ask 5 technical questions (mixed difficulty)
3. Ask 2 behavioral questions
4. Ask 1 scenario question ("What would you do if...")

After each answer, give me:
- Score (1-10)
- What was good
- What to improve
- A model answer for comparison

At the end, give me an overall assessment.
```

### Career Roadmap

```
Based on my profile, create a cybersecurity career roadmap:

- Current role: [CURRENT JOB OR "student/career changer"]
- Technical skills: [LIST YOUR SKILLS]
- Interests: [PENTESTING/BLUETEAM/FORENSICS/MALWARE/CLOUD]
- Certifications: [LIST OR "none yet"]
- 12-month goal: [SPECIFIC GOAL]

Provide:
1. 3 potential job titles I could target now
2. Skills I need to develop for each
3. Certification path (ordered, with costs and time estimates)
4. Projects that would impress hiring managers
5. Companies that hire for these roles
6. Expected salary range (entry level to 3 years experience)
```

---

## ⚡ Quick Daily AI Shortcuts

```
"Explain this error: [PASTE ERROR]"

"Give me the tcpdump filter for [TRAFFIC TYPE, e.g., 'HTTP POST requests to 192.168.1.1']"

"Convert this bash script to Python: [PASTE SCRIPT]"

"List 5 ways to test [VULNERABILITY TYPE] manually. Give me exact commands."

"What's the Metasploit module for [VULNERABILITY/CVE]? Give me the full workflow."

"Generate a one-liner reverse shell for [OS/CONSTRAINTS]. My IP: [IP], Port: [PORT]."

"Simplify this technical jargon: [PASTE]"

"What certifications should a [ROLE] have in 2026? Rank them by ROI."

"Write me a Python script that [DESCRIBE SECURITY TASK]. Include error handling."

"Review this iptables rule: [RULE]. What does it do? Any security issues?"
```

---

## 🔒 AI Safety & Ethics Guidelines

```
DO:
✅ Anonymize IP addresses, domain names, and personal data before sharing
✅ Use in isolated lab environments for testing payloads
✅ Verify AI-generated commands before running as root
✅ Ask "why" when AI suggests an approach (understand, don't copy-paste)
✅ Use local LLMs (Ollama/LM Studio) for sensitive data

DON'T:
❌ Paste client data, passwords, or real hashes into public AI tools
❌ Run AI-generated exploits without understanding them first
❌ Use AI to generate malicious content for unauthorized systems
❌ Trust AI vulnerability assessments without manual verification
❌ Share penetration test reports containing client PII with AI
```

---

## 📊 Prompt Effectiveness Rating

| Prompt Type | Best For | Rating |
|------------|----------|--------|
| "Explain X like I'm 12" | Conceptual understanding | ⭐⭐⭐⭐⭐ |
| "Compare X vs Y in a table" | Tool/technique selection | ⭐⭐⭐⭐⭐ |
| "I got this error" | Debugging | ⭐⭐⭐⭐ |
| "Generate test cases for X" | Test planning | ⭐⭐⭐⭐ |
| "Write a script that does X" | Automation | ⭐⭐⭐⭐ |
| "Analyze this scan output" | Scanner triage | ⭐⭐⭐ |
| "What's the exploit for X?" | Exploitation | ⭐⭐⭐ (verify!) |
| "Write a report about X" | Reporting | ⭐⭐⭐ (needs review) |

---

> **Pro Tip:** Save your most effective prompts in a personal Notion/GitHub document. Your prompt library will become one of your most valuable assets.

**[🔙 Back to Module 09](./module-09-budget-paths.md)** | **[🔙 Course Home](../README.md)**
