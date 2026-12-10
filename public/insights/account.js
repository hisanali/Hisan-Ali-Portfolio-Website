(() => {
  const account = document.querySelector('.account-control');
  if (account) {
    document.addEventListener('click', (e) => {
      if (!account.contains(e.target)) account.open = false;
    });
    document.addEventListener('keyup', (e) => {
      if (e.key === 'Tab' && !account.contains(document.activeElement)) account.open = false;
    });
    account.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && account.open) {
        e.preventDefault();
        e.stopPropagation();
        account.open = false;
        account.querySelector('summary').focus();
      }
    });
  }
  // Revalidate a restored private page after navigation, including a sign-out in another tab.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && document.body.dataset.mode === 'live') location.reload();
  });
})();
