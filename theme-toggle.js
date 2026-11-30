(() => {
    const root = document.documentElement;
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;

    const applyTheme = (theme) => {
        const isDark = theme === 'dark';
        root.dataset.theme = isDark ? 'dark' : 'light';
        toggle.setAttribute('aria-pressed', String(isDark));
        toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
        toggle.setAttribute('title', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    };

    applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

    toggle.addEventListener('click', () => {
        const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);

        try {
            localStorage.setItem('portfolio-theme', nextTheme);
        } catch (error) {
            console.warn('Theme preference could not be saved.', error);
        }
    });
})();
