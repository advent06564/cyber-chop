/**
 * Cybersecurity Skills Challenger — Kali Linux Edition
 * Shared JavaScript: Dark mode, navigation, collapsible sections, search
 */

document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initSidebar();
    initMobileMenu();
    initBackToTop();
    initCopyButtons();
    initSearch();
    highlightCurrentNav();
});

/* ================================================================
   THEME: Dark/Light mode toggle with localStorage persistence
   ================================================================ */
function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (saved === 'dark' || (!saved && prefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateToggleIcon(true);
    }
    
    toggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            updateToggleIcon(false);
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            updateToggleIcon(true);
        }
    });
    
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                document.documentElement.setAttribute('data-theme', 'dark');
            } else {
                document.documentElement.removeAttribute('data-theme');
            }
        }
    });
}

function updateToggleIcon(isDark) {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    toggle.innerHTML = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
}

/* ================================================================
   SIDEBAR: Mobile open/close
   ================================================================ */
function initSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const menuToggle = document.getElementById('menu-toggle');
    if (!sidebar || !overlay || !menuToggle) return;
    
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    });
    
    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // Close sidebar when a nav link is clicked (mobile)
    sidebar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

/* ================================================================
   MOBILE TOP BAR
   ================================================================ */
function initMobileMenu() {
    // The menu-toggle button is handled in initSidebar
}

/* ================================================================
   BACK TO TOP BUTTON
   ================================================================ */
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
    
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ================================================================
   CODE BLOCK COPY BUTTONS
   ================================================================ */
function initCopyButtons() {
    document.querySelectorAll('pre').forEach(pre => {
        if (pre.querySelector('.copy-btn')) return;
        
        const btn = document.createElement('button');
        btn.className = 'copy-btn';
        btn.textContent = '📋 Copy';
        btn.addEventListener('click', async () => {
            const code = pre.textContent.trim();
            try {
                await navigator.clipboard.writeText(code);
                btn.textContent = '✅ Copied!';
                setTimeout(() => { btn.textContent = '📋 Copy'; }, 2000);
            } catch {
                btn.textContent = '❌ Failed';
                setTimeout(() => { btn.textContent = '📋 Copy'; }, 2000);
            }
        });
        pre.appendChild(btn);
    });
}

/* ================================================================
   SEARCH (module filter on home page)
   ================================================================ */
function initSearch() {
    const searchInput = document.getElementById('module-search');
    if (!searchInput) return;
    
    const cards = document.querySelectorAll('.module-card');
    
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            if (!query || text.includes(query)) {
                card.style.display = '';
                card.style.opacity = '1';
            } else {
                card.style.display = 'none';
                card.style.opacity = '0';
            }
        });
    });
}

/* ================================================================
   NAVIGATION: Highlight current page
   ================================================================ */
function highlightCurrentNav() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') && currentPath.endsWith(link.getAttribute('href').replace(/^\//, ''))) {
            link.classList.add('active');
        }
    });
    
    // Highlight home
    if (currentPath.endsWith('index.html') || currentPath.endsWith('/web/') || currentPath.endsWith('/web')) {
        const homeLink = document.querySelector('.sidebar-nav a[href="index.html"]');
        if (homeLink) homeLink.classList.add('active');
    }
}

/* ================================================================
   COLLAPSIBLE: Open all details for printing
   ================================================================ */
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('details').forEach(d => d.setAttribute('open', ''));
});

window.addEventListener('afterprint', () => {
    // Respect user's choice — don't close what they manually opened
});
