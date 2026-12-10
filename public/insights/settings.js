(() => {
  const theme = document.getElementById('admin-theme-choice');
  theme.value = document.documentElement.dataset.theme || 'system';
  theme.addEventListener('change', () => {
    if (theme.value === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme.value;
    try {
      if (theme.value === 'system') localStorage.removeItem('admin-theme');
      else localStorage.setItem('admin-theme', theme.value);
    } catch {}
  });
})();
