# Module 07: Network Defense, Forensics & Reporting

> **⏱️ Estimated Time:** 3-4 Weeks | **🎯 Level:** Intermediate | **📦 Kali Category:** Sniffing & Spoofing + Forensics + Reporting

---

## 🧠 PART 1: THEORY

### 7.1 The Defense Mindset

To be a complete cybersecurity professional, you must understand BOTH offense AND defense.

```
OFFENSE (Red Team)                    DEFENSE (Blue Team)
─────────────────                     ──────────────────
"How would I break in?"              "How do I detect & stop attacks?"
Exploitation techniques               Detection & monitoring
Penetration testing                   SOC operations
Red team operations                   Incident response

                BOTH NEED EACH OTHER
                ─────────────────────
                PURPLE TEAM = Red + Blue cooperation
```

---

### 7.2 Network Sniffing & Analysis

#### Wireshark: The Network Microscope

```
┌────────────────────────────────────────┐
│           WIRESHARK ANATOMY             │
├────────────────────────────────────────┤
│  Frame 1: Ethernet Header               │
│  ├── Src MAC: aa:bb:cc:dd:ee:ff        │
│  └── Dst MAC: 11:22:33:44:55:66        │
│                                         │
│  Frame 2: IP Header                     │
│  ├── Src IP: 192.168.1.100             │
│  └── Dst IP: 8.8.8.8                   │
│                                         │
│  Frame 3: TCP Header                    │
│  ├── Src Port: 49152                    │
│  └── Dst Port: 443 (HTTPS)             │
│                                         │
│  Frame 4: TLS/Application Data          │
│  └── Encrypted payload                  │
└────────────────────────────────────────┘
```

#### Essential Wireshark Filters

```bash
# IP filters
ip.addr == 192.168.1.1              # All traffic to/from IP
ip.src == 10.0.0.5                  # Traffic FROM specific IP
ip.dst == 10.0.0.5                  # Traffic TO specific IP

# Port filters
tcp.port == 80                      # All HTTP traffic
tcp.port == 443                     # All HTTPS traffic
tcp.port == 22                      # SSH traffic
udp.port == 53                      # DNS traffic

# Protocol filters
http                                # HTTP only
dns                                 # DNS only
arp                                 # ARP only
icmp                                # Ping/traceroute

# Combined filters
http.request.method == "POST"       # POST requests
dns.qry.name contains "google"      # DNS for google
tcp.flags.syn == 1                  # SYN packets (scan detection)
http.response.code == 200           # Successful responses

# Attack detection filters
tcp.flags.syn == 1 && tcp.flags.ack == 0    # SYN scan
arp.duplicate-address-frame                 # ARP spoofing
http.request.uri contains "UNION SELECT"    # SQL injection attempts
```

---

### 7.3 Man-in-the-Middle (MITM) Attacks

```
┌──────────┐         ┌──────────┐         ┌──────────┐
│  VICTIM  │ ◄─────► │ ATTACKER │ ◄─────► │  ROUTER  │
│10.0.0.10 │         │10.0.0.5  │         │10.0.0.1  │
└──────────┘         └──────────┘         └──────────┘
     Victim thinks   Attacker sees         Normal
     it's talking    ALL traffic!         Internet
     to router
```

#### MITM Tools Comparison

| Tool | Protocol Focus | Beginner-Friendly |
|------|---------------|-------------------|
| **Bettercap** | HTTP, HTTPS, DNS, ARP | ⭐⭐⭐ Very |
| **Ettercap** | ARP, DNS, HTTP | ⭐⭐ Moderate |
| **mitmproxy** | HTTP/HTTPS only | ⭐⭐⭐ Very |
| **Responder** | LLMNR, NBT-NS, MDNS | ⭐⭐⭐ Very |

---

### 7.4 Digital Forensics

#### Types of Forensic Investigations

```
┌──────────────────────────────────────────────┐
│           FORENSIC INVESTIGATION TYPES        │
├──────────────────────────────────────────────┤
│  DISK FORENSICS                               │
│  ├── Deleted file recovery                    │
│  ├── File carving (recover without metadata)  │
│  ├── Timeline analysis                        │
│  └── File system analysis (NTFS, EXT4, etc.)  │
│                                               │
│  MEMORY FORENSICS                             │
│  ├── Running process analysis                 │
│  ├── Network connection reconstruction        │
│  ├── Malware detection                        │
│  └── Credential extraction                    │
│                                               │
│  NETWORK FORENSICS                            │
│  ├── PCAP analysis                            │
│  ├── Flow data analysis                       │
│  └── Protocol dissection                      │
│                                               │
│  MALWARE ANALYSIS                             │
│  ├── Static analysis (strings, hashes)        │
│  ├── Dynamic analysis (sandbox)               │
│  └── Reverse engineering                      │
└──────────────────────────────────────────────┘
```

#### The Forensic Process

```
1. ACQUISITION      2. ANALYSIS         3. REPORTING
   ├── Disk image       ├── File recovery     ├── Executive summary
   ├── Memory dump      ├── Timeline          ├── Technical findings
   ├── Network capture  ├── Malware scan      ├── Indicators (IOCs)
   └── Chain of custody └── Artifact search   └── Recommendations
```

---

### 7.5 Professional Pentest Reporting

A penetration test is only as good as its report. The BEST technical exploit is worthless if you can't communicate it.

#### Report Structure (SANS Methodology)

```
┌────────────────────────────────────────┐
│  1. EXECUTIVE SUMMARY (1-2 pages)      │
│  ├── For non-technical management      │
│  ├── Business impact of findings       │
│  ├── Overall risk rating               │
│  └── Top 3 critical actions needed     │
│                                        │
│  2. METHODOLOGY (1 page)               │
│  ├── Testing approach                  │
│  ├── Tools used                        │
│  ├── Scope & limitations               │
│  └── Testing timeline                  │
│                                        │
│  3. FINDINGS (bulk of report)          │
│  ├── Finding #1: [Title]               │
│  │   ├── CVSS Score                    │
│  │   ├── Description                   │
│  │   ├── Impact                        │
│  │   ├── Steps to Reproduce           │
│  │   ├── Evidence (screenshots)       │
│  │   └── Remediation                   │
│  ├── Finding #2...                     │
│                                        │
│  4. APPENDICES                         │
│  ├── Full scan output                  │
│  ├── Tool configurations               │
│  └── Glossary of terms                 │
└────────────────────────────────────────┘
```

---

## 🔨 PART 2: PRACTICE

### Lab 7.1: Wireshark Packet Analysis

```bash
# Start capturing
sudo wireshark

# CAPTURE FILTER (before recording):
# Only HTTP and DNS traffic
port 80 or port 53

# PRACTICE ANALYSES:

# 1. Find all HTTP requests
# Filter: http.request
# Click Statistics → HTTP → Requests

# 2. Find passwords in clear text
# Filter: http.request.method == "POST" && http contains "password"
# Right-click → Follow → HTTP Stream

# 3. Detect a port scan
# Filter: tcp.flags.syn == 1 && tcp.flags.ack == 0
# Statistics → Conversations
# Many SYN packets to different ports from one IP = SCAN!

# 4. Reconstruct a file download
# File → Export Objects → HTTP
# Select file → Save

# 5. DNS query analysis
# Filter: dns
# What domains is this machine looking up?
```

### Lab 7.2: Bettercap — MITM Attack (Lab Only!)

```bash
# Bettercap is modern, easy-to-use MITM tool
sudo bettercap

# Inside bettercap console:

# Enable network discovery
net.probe on
net.show

# Enable ARP spoofing (MITM)
set arp.spoof.targets 192.168.56.101   # Metasploitable
arp.spoof on

# Enable HTTP/HTTPS sniffing
net.sniff on

# Enable HTTP proxy to see/modify traffic
http.proxy on

# View captured credentials
http.proxy
# Look for login forms, cookies, tokens

# Capture to PCAP for Wireshark analysis
set net.sniff.output capture.pcap
```

### Lab 7.3: Autopsy — Digital Forensics

```bash
# Autopsy is the GUI for The Sleuth Kit
sudo autopsy

# Access at: http://localhost:9999/autopsy

# CREATE A CASE:
# 1. "New Case" → Name it
# 2. "Add Host" → Target hostname
# 3. "Add Image" → Point to a disk image

# PRACTICE: Create a test disk image
dd if=/dev/zero of=test_disk.img bs=1M count=10
sudo mkfs.ext4 test_disk.img
mkdir /mnt/test_disk
sudo mount test_disk.img /mnt/test_disk
echo "SECRET DATA: password=SuperSecret123" | sudo tee /mnt/test_disk/secret.txt
sudo rm /mnt/test_disk/secret.txt  # Delete it!
sudo umount /mnt/test_disk

# Now open test_disk.img in Autopsy
# Can you recover the deleted file?
```

### Lab 7.4: Report Generation with Dradis

```bash
# Dradis is a collaboration & reporting platform
sudo apt install dradis -y
dradis

# Access: https://localhost:3004

# WORKFLOW:
# 1. Create project for your penetration test
# 2. Upload scanner output (Nmap, Nessus, Nikto)
# 3. Dradis parses and organizes findings
# 4. Write findings with CVSS, evidence, remediation
# 5. Export as professional report (Word/PDF/HTML)
```

### Lab 7.5: Incident Response Script

```python
#!/usr/bin/env python3
"""Quick incident response data collection script"""
import subprocess
import datetime
import os
import sys

def collect_evidence(output_dir):
    """Collect volatile data before system changes"""
    os.makedirs(output_dir, exist_ok=True)
    timestamp = datetime.datetime.now().isoformat()
    
    commands = {
        'systeminfo.txt': 'uname -a && cat /etc/os-release',
        'users.txt': 'w && who && last -20',
        'processes.txt': 'ps auxf',
        'network.txt': 'netstat -tulpn && ss -tulpn',
        'connections.txt': 'netstat -anp',
        'routes.txt': 'route -n || ip route',
        'dns.txt': 'cat /etc/resolv.conf',
        'logged_in.txt': 'who /var/log/wtmp',
        'bash_history.txt': 'cat ~/.bash_history 2>/dev/null; cat /root/.bash_history 2>/dev/null',
    }
    
    with open(f"{output_dir}/manifest.txt", 'w') as m:
        m.write(f"IR Collection: {timestamp}\n")
        m.write(f"Hostname: {subprocess.run('hostname', capture_output=True, text=True).stdout}\n\n")
        
        for filename, cmd in commands.items():
            filepath = f"{output_dir}/{filename}"
            m.write(f"Collecting: {filename}\n")
            try:
                result = subprocess.run(cmd, shell=True, capture_output=True, 
                                      text=True, timeout=10)
                with open(filepath, 'w') as f:
                    f.write(f"=== {filename} ===\n")
                    f.write(f"Collected: {timestamp}\n\n")
                    f.write(result.stdout)
                    if result.stderr:
                        f.write(f"\n=== STDERR ===\n{result.stderr}")
                print(f"  [+] {filename}")
            except Exception as e:
                print(f"  [!] {filename} failed: {e}")
    
    print(f"\n[+] Evidence collected in: {output_dir}/")

if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else f"ir_evidence_{datetime.datetime.now():%Y%m%d_%H%M%S}"
    collect_evidence(out)
```

---

## 🤖 PART 3: AI TOOLS, PROMPTS & SHORTCUTS

### 7.1 AI Prompts

#### Prompt: Wireshark Analysis Assistant
```
Analyze this Wireshark capture summary:
[PASTE STATISTICS → SUMMARY OUTPUT]

1. What type of traffic dominates this capture?
2. Do you see any suspicious patterns? (scans, unusual ports, beaconing)
3. Are there any clear-text credentials in HTTP/POST traffic?
4. Identify the top talkers (most active IPs)
5. If this were a security incident, what would be your first 3 investigation steps?
```

#### Prompt: Professional Report Writer
```
Transform these raw findings into professional report language:

Finding: [DESCRIBE THE VULNERABILITY]
Technical Details: [PASTE COMMAND OUTPUT]
CVSS: [SCORE]

Create these sections for the report:
1. Executive Summary (2-3 sentences for management)
2. Technical Description (for IT team)
3. Business Impact (what could go wrong)
4. Step-by-Step Reproduction (for verification)
5. Remediation Steps (specific, actionable)
6. References (CVE, OWASP, vendor docs)
```

#### Prompt: Forensic Analysis Guide
```
I'm analyzing a potentially compromised Linux system. I've collected:
- `ps aux` output
- `netstat -anp` output
- `crontab` entries
- `~/.bash_history`

[PASTE EACH]

Walk me through your forensic analysis:
1. What indicators of compromise do you see?
2. What seems suspicious and needs deeper investigation?
3. What additional evidence should I collect?
4. What's your theory about what happened?
```

#### Prompt: MITRE ATT&CK Mapper
```
Map these penetration test findings to the MITRE ATT&CK framework:
[LIST YOUR FINDINGS]

For each finding, provide:
1. Tactic (e.g., Initial Access, Persistence, Exfiltration)
2. Technique ID (e.g., T1078, T1059)
3. Detection recommendations
4. Mitigation recommendations
```

### 7.2 AI-Powered Reporting Workflow

```
1. Collect all scanner outputs (Nmap, Nikto, Burp, manual findings)
   ↓
2. Feed each finding to AI for initial write-up
   ↓ "Write this as a professional finding with CVSS, impact, remediation"
3. AI generates draft finding → Human reviews for accuracy
   ↓
4. Feed all findings to AI for executive summary
   ↓ "Summarize these findings for a CISO: [PASTE ALL]"
5. AI generates executive summary → Human reviews and adjusts tone
   ↓
6. Assemble final report, add screenshots, format
```

### 7.3 Defense & Forensics AI Tools

| Tool | Use Case | Budget |
|------|----------|--------|
| **Wireshark + AI analysis** | Analyze captures with AI prompts | 🆓 Free |
| **Autopsy/The Sleuth Kit** | Disk forensics platform | 🆓 Free |
| **Volatility** | Memory forensics framework | 🆓 Free |
| **Dradis Community** | Pentest reporting platform | 🆓 Free |
| **PlexTrac** (Free tier) | AI-enhanced report writing | 🆓 Free (limited) |
| **Security Onion** | Full network defense platform | 🆓 Free |
| **Velociraptor** | Endpoint visibility & IR | 🆓 Free |
| **Faraday** | Collaborative pentest platform | 🆓 Free |

---

## 📋 Module 07 Checklist

- [ ] Can capture and analyze traffic with Wireshark
- [ ] Understand common Wireshark filters for attack detection
- [ ] Can perform ARP spoofing with Bettercap (in lab)
- [ ] Understand the digital forensics process
- [ ] Have recovered deleted files with Autopsy
- [ ] Can write a professional penetration test finding
- [ ] Understand the structure of a pentest report
- [ ] Used AI to transform raw findings into report language
- [ ] Used AI to analyze packet captures

---

## 📚 Module 07 Resources

| Resource | Link |
|----------|------|
| Wireshark Display Filters Reference | [wiki.wireshark.org/DisplayFilters](https://wiki.wireshark.org/DisplayFilters) |
| SANS DFIR Posters (FREE) | [sans.org/posters](https://www.sans.org/posters/) |
| Autopsy User Guide | [sleuthkit.org/autopsy](https://www.sleuthkit.org/autopsy/) |
| Volatility Command Reference | [github.com/volatilityfoundation](https://github.com/volatilityfoundation/volatility/wiki/Command-Reference) |
| MITRE ATT&CK Framework | [attack.mitre.org](https://attack.mitre.org/) |
| SANS SEC504 Incident Handling | [sans.org](https://www.sans.org/cyber-security-courses/hacker-techniques-exploits-incident-handling/) |

**Next:** [Module 08: Soft Skills & Career ➡️](./module-08-soft-skills.md)
