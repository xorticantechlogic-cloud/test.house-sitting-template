
/**
 * Initialize Theme Button State
 */
document.addEventListener('DOMContentLoaded', () => {
    const htmlRoot = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle-btn');

    if (themeToggleBtn) {
        if (htmlRoot.classList.contains('dark')) {
            themeToggleBtn.innerText = '☀️ Light Mode';
        } else {
            themeToggleBtn.innerText = '🌙 Dark Mode';
        }
    }
});
/**
 * Toggle Light / Dark Theme
 */
function toggleSystemThemeMode() {
    const htmlRoot = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle-btn');

    if (htmlRoot.classList.contains('dark')) {
        htmlRoot.classList.remove('dark');
        localStorage.setItem('stackly-premium-theme', 'light');

        if (themeToggleBtn) {
            themeToggleBtn.innerText = '🌙 Dark Mode';
        }

    } else {
        htmlRoot.classList.add('dark');
        localStorage.setItem('stackly-premium-theme', 'dark');

        if (themeToggleBtn) {
            themeToggleBtn.innerText = '☀️ Light Mode';
        }
    }
}
/**
 * Flips document layout alignments on the fly to verify RTL operational layouts
 */
function toggleSystemLayoutDirection() {
    const htmlRoot = document.documentElement;
    const currentDirectionSetting = htmlRoot.getAttribute('dir') || 'ltr';
    const directionToggleBtnElement = document.getElementById('direction-toggle-btn');
    
    if (currentDirectionSetting === 'ltr') {
        htmlRoot.setAttribute('dir', 'rtl');
        if (directionToggleBtnElement) directionToggleBtnElement.innerText = 'RTL Mode';
    } else {
        htmlRoot.setAttribute('dir', 'ltr');
        if (directionToggleBtnElement) directionToggleBtnElement.innerText = 'LTR Mode';
    }
}

/**
 * Toggles visibility arrays on the responsive mobile drawer tray overlay
 */
function toggleMobileMenuDrawer() {
    const menuDrawerElement = document.getElementById('mobile-menu-drawer');
    if (menuDrawerElement) {
        menuDrawerElement.classList.toggle('hidden');
    }
}



