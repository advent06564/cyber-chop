# Module 02: Information Gathering & Reconnaissance

> **⏱️ Estimated Time:** 2-3 Weeks | **🎯 Level:** Beginner-Intermediate | **📦 Kali Category:** Information Gathering

---

## 🧠 PART 1: THEORY

### 2.1 The Art of Reconnaissance

Reconnaissance is the FIRST phase of any security assessment. Think of it as being a detective: before you break in, you watch the building. Who goes in? What doors exist? What's the security guard's shift pattern?

#### The Two Types of Recon

| Type | Description | Risk of Detection | Tools |
|------|-------------|-------------------|-------|
| **Passive** | Gathering info WITHOUT touching the target | Zero (you're just reading public info) | Google Dorking, WHOIS, Shodan, theHarvester |
| **Active** | Directly probing the target's systems | Medium-High (your IP is logged) | Nmap, dnsrecon, Nikto |

---

### 2.2 Passive Reconnaissance (OSINT)

#### OSINT Framework

```
                    ┌─────────────┐
                    │   TARGET     │
                    └──────┬──────┘
           ┌───────────────┼───────────────┐
           ▼               ▼               ▼
    ┌──────────────┐ ┌──────────┐ ┌──────────────┐
    │ Domain Info  │ │  People  │ │  Technology   │
    ├──────────────┤ ├──────────┤ ├──────────────┤
    │ WHOIS        │ │ LinkedIn │ │ Shodan        │
    │ DNS Records  │ │ Twitter  │ │ BuiltWith     │
    │ Subdomains   │ │ GitHub   │ │ Wappalyzer    │
    │ SSL Certs    │ │ Pastebin │ │ Wayback       │
    └──────────────┘ └──────────┘ └──────────────┘
```

#### Key OSINT Data Points & Their Value

| Data Point | Tool(s) | What It Tells You |
|-----------|---------|-------------------|
| **WHOIS Records** | `whois` | Domain owner, registrar, creation date, contact info |
| **DNS Records** | `dig`, `dnsrecon` | A, MX, NS, TXT records; subdomains; mail servers |
| **SSL Certificates** | `crt.sh`, `sslscan` | Subdomains via certificate transparency logs |
| **Employee Info** | `theHarvester`, LinkedIn | Email addresses, names → password guessing targets |
| **Tech Stack** | `whatweb`, Wappalyzer | CMS, frameworks, server versions → known vulns |
| **Exposed Services** | Shodan, Censys | Open ports, running services, IoT devices |
| **Historical Data** | Wayback Machine | Old versions of sites, deleted pages, hidden dirs |

---

### 2.3 Active Reconnaissance

#### The Nmap Mastery Path

Nmap is the #1 most important reconnaissance tool. Period.

```
Level 1: Host Discovery
  nmap -sn 192.168.1.0/24          → Ping sweep: who's alive?

Level 2: Port Scanning
  nmap -p- target.com              → All 65535 ports
  nmap -p 22,80,443 target.com     → Specific ports
  nmap -F target.com               → Top 100 ports (fast)

Level 3: Service Detection
  nmap -sV target.com              → What's running on each port?
  nmap -sV --version-intensity 9   → Aggressive version detection

Level 4: OS Fingerprinting
  nmap -O target.com               → Guess the operating system

Level 5: NSE Scripts (The Real Power)
  nmap --script vuln target.com    → Vulnerability scanning
  nmap --script http-* target.com  → All HTTP-related scripts

Level 6: Stealth Scanning
  nmap -sS target.com              → SYN stealth (default, fast)
  nmap -sN target.com              → NULL scan (bypass some firewalls)
  nmap -f target.com               → Fragment packets (evade IDS)
```

#### Nmap Timing Templates

```
-T0 (Paranoid)  → Extremely slow, IDS evasion
-T1 (Sneaky)    → Slow, IDS evasion
-T2 (Polite)    → Slower, less bandwidth
-T3 (Normal)    → Default, balanced
-T4 (Aggressive) → Fast, assumes good network
-T5 (Insane)    → Very fast, assumes excellent network
```

---

### 2.4 Service Enumeration Deep Dive

Once you know what ports are open, you enumerate each service.

```bash
# HTTP/HTTPS (80/443)
whatweb target.com                          # Identify tech stack
curl -I http://target.com                    # HTTP headers
dirb http://target.com                       # Directory brute force
gobuster dir -u http://target.com -w wordlist.txt

# SMB (445)
enum4linux -a target.com                    # Full SMB enumeration
smbclient -L //target.com                   # List shares
nmap --script smb-* target.com              # All SMB NSE scripts

# SSH (22)
ssh-audit target.com                         # SSH configuration audit

# FTP (21)
nmap --script ftp-* target.com              # FTP anonymous check

# DNS (53)
dnsrecon -d target.com                      # DNS enumeration
dig axfr @ns1.target.com target.com         # Zone transfer attempt
```

---

## 🔨 PART 2: PRACTICE

### Lab 2.1: OSINT Challenge

```bash
# Pick a bug bounty program (e.g., from HackerOne or Bugcrowd)
# DO NOT attack. Only gather publicly available info.

# Step 1: Domain information
whois example.com
dig example.com ANY

# Step 2: Subdomain discovery
# Using crt.sh certificate transparency
curl -s "https://crt.sh/?q=%25.example.com&output=json" | jq .

# Step 3: Technology fingerprinting
whatweb example.com

# Step 4: Email harvesting
theHarvester -d example.com -b google,linkedin

# Step 5: Document findings in a recon report
```

### Lab 2.2: Nmap Your Lab

```bash
# Scan your Metasploitable VM
TARGET="192.168.56.101"  # Your Metasploitable IP

# Step 1: Quick discovery
nmap -sn 192.168.56.0/24

# Step 2: Port scan
nmap -sS -p- $TARGET -oN portscan.txt

# Step 3: Service detection on open ports
nmap -sV -p $(grep "open" portscan.txt | cut -d'/' -f1 | tr '\n' ',') $TARGET

# Step 4: Full scan with scripts
nmap -sS -sV -O -A --script vuln $TARGET -oN fullscan.txt

# Step 5: Analyze the output
cat fullscan.txt | grep -E "VULNERABLE|open|OS details"
```

### Lab 2.3: Service-Specific Enumeration

```bash
# Metasploitable has intentionally vulnerable services
# Enumerate each one:

# HTTP (port 80) - Find hidden directories
gobuster dir -u http://$TARGET -w /usr/share/wordlists/dirb/common.txt

# SMB (port 445) - Find open shares
enum4linux $TARGET

# FTP (port 21) - Try anonymous login
ftp $TARGET
# Username: anonymous, Password: anything

# MySQL (port 3306) - Try default credentials
nmap --script mysql-enum $TARGET
```

### Lab 2.4: Write Your First Recon Script

```python
#!/usr/bin/env python3
"""Automated recon script combining multiple tools"""
import subprocess
import sys

def run_command(cmd):
    print(f"[*] Running: {cmd}")
    result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    return result.stdout

def recon(target):
    print(f"\n{'='*50}")
    print(f"RECON REPORT FOR: {target}")
    print(f"{'='*50}\n")
    
    # WHOIS
    print("\n--- WHOIS ---")
    print(run_command(f"whois {target}")[:500])
    
    # DNS
    print("\n--- DNS RECORDS ---")
    print(run_command(f"dig {target} ANY +short"))
    
    # Quick Nmap
    print("\n--- QUICK PORT SCAN ---")
    print(run_command(f"nmap -F -sV {target}"))
    
    # HTTP Headers (if port 80/443 open)
    print("\n--- HTTP HEADERS ---")
    print(run_command(f"curl -sI http://{target}"))

if __name__ == "__main__":
    target = sys.argv[1] if len(sys.argv) > 1 else input("Target domain/IP: ")
    recon(target)
```

---

## 🤖 PART 3: AI TOOLS, PROMPTS & SHORTCUTS

### 3.1 AI Prompts for Reconnaissance

#### Prompt: Nmap Output Interpreter
```
You are a senior penetration tester. Here is Nmap output from 
a scan. Explain:
1. What each open service is
2. Which services are most likely vulnerable
3. What my next recon steps should be

[PASTE NMAP OUTPUT]
```

#### Prompt: OSINT Methodology Builder
```
I need to perform OSINT on [TARGET COMPANY]. Create a step-by-step 
OSINT checklist including:
- Domain/subdomain discovery
- Employee email harvesting
- Technology stack identification  
- Cloud storage discovery (S3 buckets, Azure blobs)
- Social media analysis
- Code repository leaks (GitHub, GitLab)

For each step, give me the exact tool and command to use.
```

#### Prompt: Service Enumeration Guide
```
I found port [PORT] open running [SERVICE, e.g., "ProFTPD 1.3.5"] 
on my target. List:
1. All ways to enumerate this service further
2. Known vulnerabilities for this version
3. Exploitation techniques I should try
4. Metasploit modules that might work
```

#### Prompt: Recon Script Generator (Python)
```
Write a Python script that automates these recon tasks for a given target IP:
1. Quick Nmap scan of top 1000 ports
2. Service version detection
3. HTTP directory brute-force if port 80/443 is open
4. DNS enumeration if port 53 is open
5. Saves all output to organized files in ./recon/<target>/

Use only standard library + subprocess calls to system tools.
```

### 3.2 AI-Assisted Recon Tools

| Tool | Description | Budget |
|------|------------|--------|
| **Shodan** (Free tier) | "Google for servers" — find exposed devices | 🆓 Free (limited) |
| **Censys** (Free tier) | Similar to Shodan, better certificate search | 🆓 Free (limited) |
| **SecurityTrails** | DNS history & subdomain discovery | 🆓 Free (limited) |
| **theHarvester + AI** | Combine with AI to analyze harvested emails/names | 🆓 Free |
| **SpiderFoot** | Automated OSINT tool, AI to prioritize findings | 🆓 Free (open source) |

### 3.3 AI Speed Shortcuts

```bash
# AI-generated Nmap command from description
# Using shell-gpt: sgpt "full port scan on 10.0.0.5, save to file, with service detection"
# → nmap -p- -sV 10.0.0.5 -oN nmap_full_scan.txt

# AI parses your scan results
sgpt "Analyze these open ports and tell me the attack surface: 
22/ssh, 80/http-Apache 2.4.7, 445/smb, 3306/mysql"
# → AI explains each service, potential vulns, and recommended tools

# AI creates a wordlist for your target
# Prompt: "Create a custom wordlist for company 'Acme Corp' founded 2010 
# in New York. Include common patterns, seasons, years, and keywords."
```

### 3.4 AI-Powered OSINT Workflow

```
Step 1:   Feed target name to AI → Get OSINT methodology
Step 2:   Run automated tools (SpiderFoot, theHarvester)
Step 3:   Feed raw output to AI → "Analyze these findings"
Step 4:   AI identifies gaps → "Check these additional sources"
Step 5:   AI prioritizes attack surface → "Focus on these 3 services"
Step 6:   Generate reconnaissance report from findings
```

---

## 📋 Module 02 Checklist

- [ ] Can perform passive OSINT on a domain
- [ ] Understand the difference between passive and active recon
- [ ] Can do a full Nmap scan with service detection and NSE scripts
- [ ] Can enumerate at least 3 different services (HTTP, SMB, FTP, etc.)
- [ ] Have written a Python recon automation script
- [ ] Used AI to analyze Nmap output at least 3 times
- [ ] Performed OSINT on a real (bug bounty) target (passive only!)
- [ ] Understand OPSEC: what leaves traces and what doesn't

---

## 📚 Module 02 Resources

| Resource | Link |
|----------|------|
| Nmap Network Scanning (Official Guide) | [nmap.org/book](https://nmap.org/book/) |
| OSINT Framework | [osintframework.com](https://osintframework.com/) |
| Nmap Scripting Engine Docs | [nmap.org/nsedoc](https://nmap.org/nsedoc/) |
| Shodan | [shodan.io](https://www.shodan.io/) |
| SANS SEC487 OSINT Course Info | [sans.org](https://www.sans.org/cyber-security-courses/open-source-intelligence-gathering/) |

---

## ⚠️ OPSEC Reminder

```
PASSIVE RECON = No direct contact = SAFE for practice on any target
ACTIVE RECON = Direct probing = ONLY on YOUR lab or authorized targets

Bug bounty scope = READ THE RULES before running any active scan.
Unauthorized scanning CAN get you banned, blocked, or into legal trouble.
```

**Next:** [Module 03: Vulnerability Analysis ➡️](./module-03-vulnerability-analysis.md)
