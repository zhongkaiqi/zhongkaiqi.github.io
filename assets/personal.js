(() => {
  const themeButton = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const themeIcon = themeButton.querySelector('.theme-icon');
  const themeKey = 'kaiqi-portfolio-theme';
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let explicitTheme = false;
  try { explicitTheme = ['light', 'dark'].includes(localStorage.getItem(themeKey)); } catch (_) {}
  const chinese = () => document.documentElement.lang === 'zh-CN';
  function refreshLabels() {
    const zh = chinese();
    const dark = document.documentElement.dataset.theme === 'dark';
    const themeText = dark ? (zh ? '浅色' : 'Light') : (zh ? '深色' : 'Dark');
    themeLabel.textContent = themeText;
    themeIcon.textContent = dark ? '☀' : '☾';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', zh ? '切换到' + themeText + '模式' : 'Switch to ' + themeText.toLowerCase() + ' mode');
    themeButton.title = themeButton.getAttribute('aria-label');
  }
  function applyTheme(theme, persist = true) {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    if (persist) {
      explicitTheme = true;
      try { localStorage.setItem(themeKey, document.documentElement.dataset.theme); } catch (_) {}
    }
    refreshLabels();
  }
  themeButton.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
  media.addEventListener?.('change', event => { if (!explicitTheme) applyTheme(event.matches ? 'dark' : 'light', false); });
  document.addEventListener('portfolio-language-change', refreshLabels);
  applyTheme(document.documentElement.dataset.theme || (media.matches ? 'dark' : 'light'), false);
})();
