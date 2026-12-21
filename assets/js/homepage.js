(() => {
  const root = document.documentElement;
  const theme = document.querySelector('.theme-toggle');
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', dark);
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });

  const viewer = document.getElementById('figure-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    document.querySelectorAll('.paper-figure').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        const image = viewer.querySelector('img');
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
        viewer.querySelector('a').href = link.href;
        viewer.querySelector('p').textContent = link.closest('li').querySelector('.title').textContent;
        viewer.showModal();
      });
    });
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }

  // Keep existing bookmarks from the original homepage usable.
  const aliases = {'#-xl': '#education', '#-news': '#news', '#-lwzl': '#publications', '#-ryjx': '#awards', '#-xshy': '#service'};
  function followBookmark() {
    const target = aliases[location.hash];
    if (target) location.replace(target);
  }
  window.addEventListener('hashchange', followBookmark);
  followBookmark();

  const sections = [...document.querySelectorAll('.section')];
  const nav = [...document.querySelectorAll('.side-nav a')];
  function updateNav() {
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 140) current = section;
    }
    if (innerHeight + scrollY >= root.scrollHeight - 4) current = sections[sections.length - 1];
    for (const link of nav) {
      const active = link.hash === '#' + current.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  document.querySelectorAll('.exp-toggle').forEach(button => {
    const list = document.getElementById(button.getAttribute('aria-controls'));
    const extra = [...list.children].slice(Number(button.dataset.limit));
    function expand(open) {
      extra.forEach(row => row.hidden = !open);
      button.querySelector('span').textContent = open ? 'Show less' : 'Show more';
      button.setAttribute('aria-expanded', open);
      updateNav();
    }
    expand(false);
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'false';
      expand(open);
      if (!open && button.getBoundingClientRect().top < 60) list.closest('section').scrollIntoView();
    });
  });

  root.classList.add('js');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const item of entries) if (item.isIntersecting) {
        item.target.classList.add('visible');
        observer.unobserve(item.target);
      }
    }, {rootMargin: '60px'});
    sections.forEach(section => observer.observe(section));
  } else sections.forEach(section => section.classList.add('visible'));
  window.addEventListener('scroll', updateNav, {passive: true});
  window.addEventListener('resize', updateNav);
  updateNav();

  // Load once per production page view, even if the visitor never scrolls down.
  const visitors = document.getElementById('visitors');
  if (visitors && location.hostname === 'kaio-99.github.io') {
    const endpoint = 'https://www.stats4u.net/?action=pic&s4uid=8060512648&plang=en&s4ustyleid=';
    const map = visitors.querySelector('.visitor-map');
    const counts = visitors.querySelector('.visitor-counts');
    const totals = counts.querySelector('img');
    map.onload = () => {
      visitors.hidden = false;
      if (location.hash === '#visitors') visitors.scrollIntoView();
      updateNav();
      // Stats4U's read-only refresh flag prevents the totals from recording another hit.
      totals.onload = () => { counts.hidden = false; };
      totals.src = endpoint + '950&form=panel&el=1,2,3&c1=034786&c2=4577a0&rl=1';
    };
    // City dots also cover places too small for the country outlines.
    map.src = endpoint + 'map_w&pal=ocean&bg=none&kopf=0&orte=1';
  }
})();
