# Module 01: Foundations & Pre-Requisites

> **⏱️ Estimated Time:** 2-4 Weeks | **🎯 Level:** Absolute Beginner

---

## 🧠 PART 1: THEORY

### 1.1 What Is Cybersecurity?

Cybersecurity protects systems, networks, and data from digital attacks. Think of it as a castle:
- **Walls** = Firewalls & Network Security
- **Guards** = Intrusion Detection Systems
- **Locks** = Authentication & Encryption
- **Patrols** = Monitoring & Incident Response

#### The 3 Pillars (CIA Triad)

| Pillar | Meaning | Example |
|--------|---------|---------|
| **Confidentiality** | Only authorized people can see data | Encryption, passwords |
| **Integrity** | Data hasn't been tampered with | Checksums, digital signatures |
| **Availability** | Systems are up when needed | Backups, DDoS protection |

---

### 1.2 Linux Essentials (Your New Home)

Kali Linux is built on Debian Linux. You MUST be comfortable with the terminal.

#### Pre-Requisite Skills

| Skill | Why You Need It | Time to Learn |
|-------|-----------------|---------------|
| Basic Linux commands | Everything in Kali runs via CLI | 3-5 days |
| File permissions (`chmod`, `chown`) | Understanding system security | 1-2 days |
| Process management (`ps`, `kill`, `top`) | Controlling tools & exploits | 1 day |
| Package management (`apt`, `dpkg`) | Installing security tools | 1 day |
| Basic bash scripting | Automating recon & attacks | 3-5 days |
| Text processing (`grep`, `awk`, `sed`) | Parsing tool output | 2-3 days |

#### Essential Linux Commands Cheat Sheet

```bash
# Navigation
pwd                    # Where am I?
ls -la                 # List all files with details
cd /path               # Change directory
find / -name "file"    # Search for files

# File Operations
cat file.txt           # View file contents
head -n 20 file.txt    # First 20 lines
tail -f log.txt        # Follow log in real-time
grep "pattern" file    # Search inside files
nano file.txt          # Edit file (beginner editor)

# Permissions
chmod +x script.sh     # Make executable
chmod 600 secret.txt   # Owner read/write only
sudo command           # Run as root (careful!)

# Networking
ifconfig               # Show network interfaces
ip addr                # Modern network info
ping google.com        # Test connectivity
netstat -tulpn         # Show open ports
ss -tulpn              # Modern alternative to netstat

# Process Control
ps aux                 # List all processes
kill -9 PID            # Force kill a process
htop                   # Pretty process viewer
```

---

### 1.3 Networking Fundamentals

You can't hack what you don't understand. Networking is the backbone.

#### Must-Know Concepts

```
OSI Model (7 Layers)          TCP/IP Model (4 Layers)
─────────────────────         ──────────────────────
7. Application    ←──→        Application
6. Presentation   ←──→        (HTTP, FTP, DNS, SSH)
5. Session        ←──→        
4. Transport      ←──→        Transport (TCP/UDP)
3. Network        ←──→        Internet (IP, ICMP)
2. Data Link      ←──→        Network Access
1. Physical       ←──→        (Ethernet, Wi-Fi)
```

#### Key Networking Knowledge

| Topic | Why It Matters |
|-------|---------------|
| **TCP vs UDP** | TCP is reliable (web, email); UDP is fast (streaming, gaming) |
| **Port Numbers** | 22=SSH, 80=HTTP, 443=HTTPS, 445=SMB, 3389=RDP |
| **Subnetting & CIDR** | Understanding network ranges for scanning |
| **DNS** | Translates names→IPs; critical attack surface |
| **HTTP/HTTPS** | The web runs on this; essential for web app hacking |
| **ARP & MAC Addresses** | Local network communication |
| **DHCP** | How devices get IP addresses |

---

### 1.4 Scripting Basics

You need to automate. **Python** is the industry standard.

#### Python for Security (Minimal Viable Skills)

```python
# 1. Working with files
with open('targets.txt', 'r') as f:
    for line in f:
        print(f"Scanning {line.strip()}...")

# 2. Making HTTP requests
import requests
response = requests.get('http://target.com')
print(response.headers)

# 3. Running system commands
import subprocess
result = subprocess.run(['nmap', '-sV', '192.168.1.1'], 
                       capture_output=True, text=True)
print(result.stdout)

# 4. Basic socket programming
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.connect(('target.com', 80))
s.send(b'GET / HTTP/1.0\r\n\r\n')
print(s.recv(1024))

# 5. Parsing JSON
import json
data = json.loads(response.text)
for item in data['results']:
    print(item['name'])
```

#### Bash Scripting Essentials

```bash
#!/bin/bash
# Quick port scan script
for port in {1..1024}; do
    timeout 1 bash -c "echo >/dev/tcp/$1/$port" 2>/dev/null &&
        echo "Port $port is OPEN"
done
```

---

### 1.5 Setting Up Your Lab

#### Option A: Virtual Machine (Recommended for Beginners)

```
┌──────────────────────────────────────┐
│  Your Computer (Windows/Mac/Linux)   │
│  ┌────────────────────────────────┐  │
│  │  VirtualBox (FREE)             │  │
│  │  ┌──────────────────────────┐  │  │
│  │  │  Kali Linux VM           │  │  │
│  │  │  (Attacker Machine)      │  │  │
│  │  └──────────────────────────┘  │  │
│  │  ┌──────────────────────────┐  │  │
│  │  │  Metasploitable 2 VM     │  │  │
│  │  │  (Target Machine)        │  │  │
│  │  └──────────────────────────┘  │  │
│  └────────────────────────────────┘  │
└──────────────────────────────────────┘
```

**Setup Steps:**
1. Download [VirtualBox](https://www.virtualbox.org/) — **Free**
2. Download [Kali Linux VM](https://www.kali.org/get-kali/#kali-virtual-machines) — **Free**
3. Download [Metasploitable 2](https://sourceforge.net/projects/metasploitable/) — **Free**
4. Import both VMs into VirtualBox
5. Set both VMs to "Host-Only Network" so they can communicate
6. Boot up and verify: `ping <metasploitable-ip>`

#### Option B: Cloud Lab (No Local Installation)

- **AWS Free Tier**: Run Kali EC2 instance (t2.micro, free for 12 months)
- **Google Cloud**: $300 free credits for new accounts

#### Option C: Live USB

- Write Kali ISO to USB with [Rufus](https://rufus.ie/) (Windows) or `dd` (Linux)
- Boot directly from USB — no installation needed

---

## 🔨 PART 2: PRACTICE

### Lab 1.1: Linux Survival

```bash
# EXERCISE 1: File System Navigation
# Find all .conf files modified in the last 7 days
find /etc -name "*.conf" -mtime -7

# EXERCISE 2: Process Investigation
# List all processes running as root
ps aux | grep "^root"

# EXERCISE 3: Network Discovery
# Scan your local network for live hosts
sudo arp-scan --localnet

# EXERCISE 4: Script Creation
# Write a bash script that:
# - Takes an IP as argument
# - Pings it to check if alive
# - Scans ports 21,22,80,443
# - Saves results to a file
```

### Lab 1.2: Set Up Metasploitable Target

```bash
# From Kali, verify your target
nmap -sn 192.168.56.0/24          # Discover target IP
nmap -sV <target_ip>              # Service scan
```

### Lab 1.3: Python Port Scanner

```python
#!/usr/bin/env python3
"""Simple TCP port scanner - your first security tool!"""
import socket
import sys

def scan_port(host, port):
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1)
        result = sock.connect_ex((host, port))
        if result == 0:
            print(f"[+] Port {port}/tcp is OPEN")
        sock.close()
    except:
        pass

if __name__ == "__main__":
    host = sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1"
    print(f"Scanning {host}...")
    for port in range(1, 1025):
        scan_port(host, port)
```

---

## 🤖 PART 3: AI TOOLS, PROMPTS & SHORTCUTS

### 3.1 AI Prompt Templates for Beginners

#### Prompt: Linux Command Explanation
```
You are a Linux expert teaching a cybersecurity beginner.
Explain what this command does, breaking down each part:
[PASTE COMMAND]

Then explain when a penetration tester would use it.
```

#### Prompt: Networking Concept Clarifier
```
Act as a cybersecurity instructor. Explain [CONCEPT, e.g., "TCP 
three-way handshake"] using a real-world analogy. Then explain 
how an attacker could exploit this process.
```

#### Prompt: Error Debugger
```
I ran this command in Kali Linux and got this error:
[PASTE COMMAND]
[PASTE ERROR]

Explain what went wrong in simple terms and how to fix it.
```

#### Prompt: Study Plan Generator
```
Create a 2-week study plan for learning Linux basics focused on 
cybersecurity. I have [BEGINNER/INTERMEDIATE] experience. Include:
- Daily topics (30-60 min/day)
- Hands-on exercises
- Key commands to practice
```

### 3.2 AI Tools for Module 01

| Tool | Use For | Budget |
|------|---------|--------|
| **ChatGPT / Claude** (Free tier) | Explaining concepts, debugging errors | 🆓 Free |
| **ShellGPT** (`pip install shell-gpt`) | Generate shell commands from natural language | 🆓 Free |
| **ExplainShell.com** | Breaks down any Linux command visually | 🆓 Free |
| **GitHub Copilot** (Free for students) | Write Python/Bash scripts faster | 🆓 Free* |
| **Warp Terminal** (Free) | AI-powered terminal with explanations | 🆓 Free |

### 3.3 AI Shortcuts

```bash
# Use AI to generate commands from plain English
# Install shell-gpt first: pip install shell-gpt
sgpt "scan all open ports on 192.168.1.1 and save to file"
# → AI generates: nmap -p- 192.168.1.1 -oN scan_results.txt

# Use AI to explain complex man pages
sgpt "explain what nmap -sS -sV -O -p- means"
```

### 3.4 Speed Learning Tips

1. **"Explain it to me like I'm 12"** — Use this prompt suffix for any concept
2. **"What's the intuition behind..."** — For understanding WHY, not just HOW
3. **"Generate 5 practice exercises for..."** — Create your own labs
4. **"Compare X and Y in a table"** — Fast comparison learning
5. **"Quiz me on..."** — Active recall with AI

---

## 📋 Module 01 Checklist

- [ ] Can navigate Linux filesystem confidently
- [ ] Understand file permissions and can modify them
- [ ] Can write a basic Python script
- [ ] Can write a basic Bash script
- [ ] Understand TCP/IP, ports, and the OSI model
- [ ] Have Kali Linux running in a VM
- [ ] Can ping your Metasploitable target
- [ ] Have used AI to explain at least 5 new concepts
- [ ] Completed the port scanner Python exercise

---

## 📚 Free Resources for Module 01

| Resource | Link |
|----------|------|
| Kali Linux Revealed (Free Book) | [offsec.com/kali-training](https://www.offsec.com/kali-training/) |
| Linux Journey (Interactive) | [linuxjourney.com](https://linuxjourney.com/) |
| OverTheWire Bandit (Linux CTF) | [overthewire.org/wargames/bandit](https://overthewire.org/wargames/bandit/) |
| Python for Everybody (Free Course) | [py4e.com](https://www.py4e.com/) |
| SANS Cyber Aces (Free) | [cyberaces.org](https://www.cyberaces.org/) |
| Professor Messer Network+ (Free Videos) | [YouTube](https://www.youtube.com/@professormesser) |

---

> **💡 Pro Tip:** Spend 70% of your time on PRACTICE, 20% on THEORY, and 10% learning AI tools. The terminal should be your second home.

**Next:** [Module 02: Information Gathering ➡️](./module-02-reconnaissance.md)
