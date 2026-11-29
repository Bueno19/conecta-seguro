try {
  const savedTheme = localStorage.getItem('conecta-seguro-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = savedTheme === 'dark' || (!savedTheme && systemPrefersDark) ? 'dark' : 'light';
} catch {
  document.documentElement.dataset.theme = 'light';
}
