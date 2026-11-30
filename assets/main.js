// Idioma (ES/EN) y tema (oscuro/claro), recordados en el navegador
(function () {
  const root = document.documentElement;
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  const lang = get('lang') || (navigator.language || 'es').slice(0, 2);
  root.lang = lang === 'en' ? 'en' : 'es';
  const theme = get('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.dataset.theme = theme;

  document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-btn');
    const themeBtn = document.getElementById('theme-btn');
    const menuBtn = document.getElementById('menu-btn');
    const links = document.querySelector('.links');
    const paint = () => {
      if (langBtn) langBtn.textContent = root.lang === 'es' ? 'EN' : 'ES';
      if (themeBtn) themeBtn.textContent = root.dataset.theme === 'dark' ? '☀' : '☾';
    };
    paint();
    langBtn && langBtn.addEventListener('click', () => { root.lang = root.lang === 'es' ? 'en' : 'es'; set('lang', root.lang); paint(); });
    themeBtn && themeBtn.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; set('theme', root.dataset.theme); paint(); });
    menuBtn && menuBtn.addEventListener('click', () => links.classList.toggle('open'));
    links && links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

    const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }) : null;
    document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  });
})();
