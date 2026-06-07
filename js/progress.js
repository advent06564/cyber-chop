/**
 * Cybersecurity Skills Challenger — Progress Tracking
 * localStorage-based engine: module completion, checklists, CTF challenges, dashboard
 */
(function() {

const STORAGE_KEY = 'cyberskills_progress';

/* ================================================================
   DATA MODEL
   ================================================================ */
const DEFAULT_PROGRESS = {
    modules: {},
    ctf: {},
    ctfPoints: 0,
    lastUpdated: null
};

// Module metadata (for dashboard)
const MODULE_META = {
    m01: { name: 'Foundations & Setup', num: 1, checklists: 9 },
    m02: { name: 'Reconnaissance', num: 2, checklists: 9 },
    m03: { name: 'Vulnerability Analysis', num: 3, checklists: 8 },
    m04: { name: 'Web App Security', num: 4, checklists: 9 },
    m05: { name: 'Exploitation', num: 5, checklists: 8 },
    m06: { name: 'Password & Wireless', num: 6, checklists: 8 },
    m07: { name: 'Defense & Forensics', num: 7, checklists: 9 },
    m08: { name: 'Soft Skills & Career', num: 8, checklists: 7 },
    m09: { name: 'Budget Paths', num: 9, checklists: 7 }
};

const CTF_META = {
    B01: { module: 'm01', name: 'The Lost Key', points: 100 },
    B02: { module: 'm02', name: 'Who Owns This?', points: 100 },
    B03: { module: 'm03', name: 'Scanner Says What?', points: 100 },
    B04: { module: 'm04', name: 'Login Bypass', points: 100 },
    B05: { module: 'm05', name: 'First Blood', points: 100 },
    B06: { module: 'm06', name: 'Hash Hunter', points: 100 },
    B07: { module: 'm07', name: 'Packet Detective', points: 100 },
    I01: { module: 'm01', name: 'Permission Maze', points: 250 },
    I02: { module: 'm02', name: 'Silent Enumeration', points: 250 },
    I03: { module: 'm03', name: 'False Flag', points: 250 },
    I04: { module: 'm04', name: 'Cookie Monster', points: 250 },
    I05: { module: 'm05', name: 'Pivot King', points: 250 },
    I06: { module: 'm06', name: 'The Great Crack-Off', points: 250 },
    I07: { module: 'm07', name: 'Deleted but Not Gone', points: 250 },
    A01: { module: 'm01', name: 'The Hidden Service', points: 500 },
    A02: { module: 'm02', name: 'The Ghost Network', points: 500 },
    A03: { module: 'm03', name: 'Zero-Day Hunt', points: 500 },
    A04: { module: 'm04', name: 'Blind Trust', points: 500 },
    A05: { module: 'm05', name: 'Root of All Evil', points: 500 },
    A06: { module: 'm06', name: 'Ghost in the Air', points: 500 },
    A07: { module: 'm07', name: 'The Breach Timeline', points: 500 }
};

/* ================================================================
   STORAGE HELPERS
   ================================================================ */
function load() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
        const data = JSON.parse(raw);
        // Merge with defaults to handle new fields in future updates
        return Object.assign(JSON.parse(JSON.stringify(DEFAULT_PROGRESS)), data);
    } catch (e) {
        return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
    }
}

function save(data) {
    data.lastUpdated = new Date().toISOString();
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
        console.warn('Progress: localStorage full, could not save');
    }
}

function ensureModule(data, moduleId) {
    if (!data.modules[moduleId]) {
        data.modules[moduleId] = {
            completed: false,
            checklists: [],
            completedAt: null
        };
    }
    return data.modules[moduleId];
}

/* ================================================================
   COMPLETION CALCULATIONS
   ================================================================ */
function calcModuleProgress(data, moduleId) {
    const mod = data.modules[moduleId];
    if (!mod) return { pct: 0, done: 0, total: 0 };
    const meta = MODULE_META[moduleId];
    if (!meta) return { pct: 0, done: 0, total: 0 };
    const checked = mod.checklists.filter(Boolean).length;
    // Module is complete if all checklists done OR manual toggle is on
    const total = meta.checklists;
    const done = mod.completed ? total : checked;
    return {
        pct: total > 0 ? Math.round((done / total) * 100) : 0,
        done: done,
        total: total,
        isComplete: mod.completed
    };
}

function calcOverallProgress(data) {
    const moduleIds = Object.keys(MODULE_META);
    let totalChecklists = 0;
    let doneChecklists = 0;
    let completedModules = 0;

    moduleIds.forEach(mid => {
        const mod = data.modules[mid];
        const meta = MODULE_META[mid];
        if (!meta) return;
        totalChecklists += meta.checklists;
        if (mod) {
            if (mod.completed) {
                doneChecklists += meta.checklists;
                completedModules++;
            } else {
                doneChecklists += (mod.checklists || []).filter(Boolean).length;
            }
        }
    });

    const pct = totalChecklists > 0 ? Math.round((doneChecklists / totalChecklists) * 100) : 0;

    // CTF points
    let ctfPoints = 0;
    Object.keys(CTF_META).forEach(cid => {
        if (data.ctf[cid]) ctfPoints += CTF_META[cid].points;
    });

    // Rank
    let rank = { title: 'Script Kiddie', color: '#27ae60', emoji: '🟢' };
    if (ctfPoints > 700) rank = { title: 'Security Analyst', color: '#2980b9', emoji: '🔵' };
    if (ctfPoints > 2100) rank = { title: 'Penetration Tester', color: '#8e44ad', emoji: '🟣' };
    if (ctfPoints > 4200) rank = { title: 'Senior Pentester', color: '#e67e22', emoji: '🟠' };
    if (ctfPoints > 7350) rank = { title: 'Red Team Operator', color: '#e74c3c', emoji: '🔴' };

    return {
        pct,
        doneChecklists,
        totalChecklists,
        completedModules,
        totalModules: moduleIds.length,
        ctfPoints,
        ctfTotal: 8050,
        ctfCompleted: Object.values(data.ctf).filter(Boolean).length,
        ctfTotalCount: Object.keys(CTF_META).length,
        rank
    };
}

/* ================================================================
   UI: SIDEBAR PROGRESS BAR
   ================================================================ */
function renderSidebarProgress() {
    const sidebarNav = document.querySelector('.sidebar-nav');
    if (!sidebarNav) return;

    // Remove existing progress bar if any
    const existing = document.getElementById('sidebar-progress');
    if (existing) existing.remove();

    const data = load();
    const overall = calcOverallProgress(data);

    const container = document.createElement('div');
    container.id = 'sidebar-progress';
    container.innerHTML = `
        <div class="nav-section">Your Progress</div>
        <a href="modules/progress.html" class="progress-summary">
            <div class="progress-mini">
                <div class="progress-mini-bar">
                    <div class="progress-mini-fill" style="width:${overall.pct}%"></div>
                </div>
                <span class="progress-mini-text">${overall.pct}% Complete</span>
            </div>
            <span class="progress-mini-detail">${overall.completedModules}/${overall.totalModules} modules · ${overall.ctfPoints} CTF pts</span>
        </a>
    `;
    sidebarNav.appendChild(container);
}

/* ================================================================
   UI: MODULE CHECKLIST TOGGLES (on module pages)
   ================================================================ */
function detectModuleId() {
    const path = window.location.pathname;
    const match = path.match(/(\d{2})-(?:foundations|reconnaissance|vulnerability|web-app|exploitation|passwords|defense|soft|budget)/);
    if (match) return 'm' + match[1];

    // Fallback: check page content
    const header = document.querySelector('.module-header h1');
    if (header) {
        const text = header.textContent;
        const numMatch = text.match(/Module\s*0?(\d)/i);
        if (numMatch) return 'm0' + numMatch[1];
    }
    return null;
}

function initChecklistToggles() {
    const moduleId = detectModuleId();
    if (!moduleId) return;

    const data = load();
    const mod = ensureModule(data, moduleId);

    // If module is marked complete, check all. Otherwise, restore saved checkmarks.
    const checklistItems = document.querySelectorAll('.checklist li');
    if (checklistItems.length === 0) return;

    checklistItems.forEach((li, idx) => {
        li.style.cursor = 'pointer';
        li.setAttribute('role', 'checkbox');

        // Restore state
        const checked = mod.completed || (mod.checklists && mod.checklists[idx]);
        if (checked) {
            li.classList.add('checked');
            li.setAttribute('aria-checked', 'true');
        } else {
            li.setAttribute('aria-checked', 'false');
        }

        li.addEventListener('click', function(e) {
            e.preventDefault();
            const d = load();
            const m = ensureModule(d, moduleId);

            // Ensure checklists array is long enough
            while (m.checklists.length <= idx) m.checklists.push(false);

            m.checklists[idx] = !m.checklists[idx];

            // If module was manually completed and user unchecks something, un-complete
            if (m.completed && !m.checklists[idx]) {
                m.completed = false;
                m.completedAt = null;
            }

            // Check if all checklists are done → auto-complete module
            const meta = MODULE_META[moduleId];
            if (meta && m.checklists.filter(Boolean).length >= meta.checklists) {
                m.completed = true;
                m.completedAt = new Date().toISOString();
            }

            save(d);

            // Toggle visual
            li.classList.toggle('checked');
            li.setAttribute('aria-checked', m.checklists[idx] ? 'true' : 'false');

            renderSidebarProgress();
        });
    });

    // Also add a "Mark Module Complete" button at end of content
    addModuleCompleteToggle(moduleId, data);
}

function addModuleCompleteToggle(moduleId, data) {
    // Find the nav-buttons container (bottom of page)
    const navButtons = document.querySelector('.nav-buttons');
    if (!navButtons) return;

    const mod = ensureModule(data, moduleId);

    const toggleWrap = document.createElement('div');
    toggleWrap.className = 'module-complete-toggle';
    toggleWrap.innerHTML = `
        <label class="complete-label">
            <input type="checkbox" class="complete-checkbox" ${mod.completed ? 'checked' : ''}>
            <span>✅ Mark Module ${MODULE_META[moduleId] ? MODULE_META[moduleId].num : ''} as Complete</span>
        </label>
    `;

    navButtons.parentNode.insertBefore(toggleWrap, navButtons.nextSibling);

    const checkbox = toggleWrap.querySelector('.complete-checkbox');
    checkbox.addEventListener('change', function() {
        const d = load();
        const m = ensureModule(d, moduleId);

        if (this.checked) {
            m.completed = true;
            m.completedAt = new Date().toISOString();
            // Mark all checklists as done
            const meta = MODULE_META[moduleId];
            if (meta) {
                while (m.checklists.length < meta.checklists) m.checklists.push(true);
                m.checklists = m.checklists.map(() => true);
            }
            // Visually check all items
            document.querySelectorAll('.checklist li').forEach(li => {
                li.classList.add('checked');
                li.setAttribute('aria-checked', 'true');
            });
        } else {
            m.completed = false;
            m.completedAt = null;
        }

        save(d);
        renderSidebarProgress();
    });
}

/* ================================================================
   UI: CTF CHALLENGE COMPLETION TOGGLES
   ================================================================ */
function initCTFToggles() {
    // Detect if we're on the CTF challenges page
    if (!window.location.pathname.includes('ctf-challenges')) return;

    const data = load();

    // Find all challenge headings (h3 with challenge IDs)
    const headings = document.querySelectorAll('h3');
    headings.forEach(h3 => {
        // Match patterns like "B01:" or "I04:" or "A07:"
        const text = h3.textContent.trim();
        const match = text.match(/^([BIA]\d{2}):/);
        if (!match) return;
        const ctfId = match[1];
        if (!CTF_META[ctfId]) return;

        const isComplete = !!data.ctf[ctfId];

        // Add toggle button
        const btn = document.createElement('button');
        btn.className = 'ctf-toggle' + (isComplete ? ' ctf-done' : '');
        btn.textContent = isComplete ? '✅ Completed' : '☐ Mark Complete';
        btn.setAttribute('aria-label', `Toggle completion for ${ctfId}`);
        btn.style.cssText = 'margin-left:0.5rem;font-size:0.8rem;cursor:pointer;';

        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const d = load();
            d.ctf[ctfId] = !d.ctf[ctfId];
            save(d);

            if (d.ctf[ctfId]) {
                btn.textContent = '✅ Completed';
                btn.classList.add('ctf-done');
            } else {
                btn.textContent = '☐ Mark Complete';
                btn.classList.remove('ctf-done');
            }

            renderSidebarProgress();
        });

        // Insert after the h3 text (before any child elements)
        h3.appendChild(btn);
    });
}

/* ================================================================
   UI: DASHBOARD PAGE (progress.html)
   ================================================================ */
function initDashboard() {
    if (!window.location.pathname.endsWith('progress.html')) {
        // On non-dashboard pages, ensure complete toggles use relative path
        if (document.querySelector('.sidebar-nav')) {
            // Fix progress link to use correct relative path
            const link = document.querySelector('.sidebar-nav a[href*="progress"]');
            if (link) {
                const isInModules = window.location.pathname.includes('/modules/');
                if (isInModules) {
                    link.setAttribute('href', 'progress.html');
                } else {
                    link.setAttribute('href', 'modules/progress.html');
                }
            }
        }
        return;
    }

    renderDashboard();
}

function renderDashboard() {
    const data = load();
    const overall = calcOverallProgress(data);

    // Find dashboard containers
    const circlePct = document.getElementById('dash-circle-pct');
    const circleText = document.getElementById('dash-circle-text');
    const barFill = document.getElementById('dash-bar-fill');
    const modulesDone = document.getElementById('dash-modules-done');
    const ctfScore = document.getElementById('dash-ctf-score');
    const ctfChallenges = document.getElementById('dash-ctf-challenges');
    const rankBadge = document.getElementById('dash-rank');
    const moduleDetails = document.getElementById('dash-module-details');
    const ctfDetails = document.getElementById('dash-ctf-details');
    const btnReset = document.getElementById('dash-reset');

    // Circle progress - set variable on common ancestor
    if (circlePct) {
        circlePct.textContent = overall.pct + '%';
        const circle = document.querySelector('.progress-circle');
        if (circle) circle.style.setProperty('--progress-pct', overall.pct);
    }
    if (circleText) circleText.textContent = `${overall.doneChecklists}/${overall.totalChecklists} tasks`;

    // Bar fill
    if (barFill) barFill.style.width = overall.pct + '%';

    // Stat card overall text
    const statOverall = document.getElementById('dash-stat-overall');
    if (statOverall) statOverall.textContent = overall.pct + '%';

    // Summary stats
    if (modulesDone) modulesDone.textContent = `${overall.completedModules}/${overall.totalModules}`;
    if (ctfScore) ctfScore.textContent = overall.ctfPoints.toLocaleString();
    if (ctfChallenges) ctfChallenges.textContent = `${overall.ctfCompleted}/${overall.ctfTotalCount}`;
    if (rankBadge) {
        rankBadge.textContent = overall.rank.emoji + ' ' + overall.rank.title;
        rankBadge.style.borderColor = overall.rank.color;
        rankBadge.style.color = overall.rank.color;
    }

    // Module detail rows
    if (moduleDetails) {
        moduleDetails.innerHTML = '';
        Object.keys(MODULE_META).forEach(mid => {
            const meta = MODULE_META[mid];
            const prog = calcModuleProgress(data, mid);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${String(meta.num).padStart(2,'0')}</strong></td>
                <td>${meta.name}</td>
                <td>
                    <div class="progress-mini-bar" style="flex:1;min-width:80px;">
                        <div class="progress-mini-fill" style="width:${prog.pct}%;${prog.isComplete ? 'background:var(--green);' : ''}"></div>
                    </div>
                </td>
                <td style="text-align:right;font-weight:600;${prog.isComplete ? 'color:var(--green);' : ''}">${prog.pct}%</td>
                <td style="text-align:center">${prog.isComplete ? '✅' : (prog.pct > 0 ? '🔄' : '⏳')}</td>
            `;
            moduleDetails.appendChild(row);
        });
    }

    // CTF detail rows
    if (ctfDetails) {
        ctfDetails.innerHTML = '';
        const sorted = Object.keys(CTF_META).sort((a, b) => {
            const tierOrder = { B: 1, I: 2, A: 3 };
            return (tierOrder[a[0]] - tierOrder[b[0]]) || a.localeCompare(b);
        });
        sorted.forEach(cid => {
            const meta = CTF_META[cid];
            const done = !!data.ctf[cid];
            const row = document.createElement('tr');
            row.className = done ? 'ctf-row-done' : '';
            row.innerHTML = `
                <td><span class="badge-${meta.points === 100 ? 'free' : meta.points === 250 ? 'paid' : 'pro'}">${cid}</span></td>
                <td>${meta.name}</td>
                <td style="text-align:right">${meta.points}</td>
                <td style="text-align:center">${done ? '✅' : '☐'}</td>
                <td style="text-align:center">
                    <button class="ctf-dash-toggle" data-ctf="${cid}" style="cursor:pointer;background:none;border:1px solid var(--border-color);border-radius:4px;padding:2px 8px;font-size:0.75rem;color:var(--text-primary);">
                        ${done ? 'Undo' : '✓ Done'}
                    </button>
                </td>
            `;
            ctfDetails.appendChild(row);
        });

        // Wire up toggle buttons
        ctfDetails.querySelectorAll('.ctf-dash-toggle').forEach(btn => {
            btn.addEventListener('click', function() {
                const cid = this.getAttribute('data-ctf');
                const d = load();
                d.ctf[cid] = !d.ctf[cid];
                save(d);
                renderDashboard();
                renderSidebarProgress();
            });
        });
    }

    // Reset button
    if (btnReset) {
        btnReset.addEventListener('click', function() {
            if (confirm('Are you sure you want to reset ALL progress? This cannot be undone.')) {
                localStorage.removeItem(STORAGE_KEY);
                renderDashboard();
                renderSidebarProgress();
            }
        });
    }
}

/* ================================================================
   INITIALIZATION
   ================================================================ */
document.addEventListener('DOMContentLoaded', function() {
    // Always render sidebar progress bar (on all pages)
    renderSidebarProgress();

    // Page-specific initializations
    initChecklistToggles();
    initCTFToggles();
    initDashboard();
});

})();
