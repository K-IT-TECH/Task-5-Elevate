const root = document.documentElement;
if (window.matchMedia('(prefers-color-scheme: dark)').matches) root.classList.add('dark');
document.getElementById('theme').addEventListener('click', () => root.classList.toggle('dark'));
document.getElementById('year').textContent = new Date().getFullYear();
