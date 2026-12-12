// Phone "More" pill: opens the sheet with the remaining admin pages.
(() => {
  const more = document.getElementById('more-pages');
  const sheet = document.getElementById('more-sheet');
  if (!more || !sheet) return;
  more.addEventListener('click', () => sheet.showModal());
  sheet.addEventListener('click', (event) => { if (event.target === sheet) sheet.close(); });
})();
