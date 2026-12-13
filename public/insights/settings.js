(() => {
  const choices = document.querySelectorAll('input[name="admin-theme"]');
  const current = document.documentElement.dataset.theme || 'system';
  for (const choice of choices) {
    choice.checked = choice.value === current;
    choice.addEventListener('change', () => {
      const value = choice.value;
      if (value === 'system') delete document.documentElement.dataset.theme;
      else document.documentElement.dataset.theme = value;
      try {
        if (value === 'system') localStorage.removeItem('admin-theme');
        else localStorage.setItem('admin-theme', value);
      } catch {}
    });
  }
})();
