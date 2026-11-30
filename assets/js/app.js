/* JavaScript sin dependencias. También funciona al abrir index.html directamente. */
(() => {
  'use strict';
  const doc = document;
  const all = (selector, root = doc) => [...root.querySelectorAll(selector)];
  const one = (selector, root = doc) => root.querySelector(selector);
  const storage = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* El sitio no depende del almacenamiento. */ } }
  };
  let language = storage.get('ana-portfolio-language') === 'en' ? 'en' : 'es';
  let activeFilter = 'all';
  const announce = (es, en) => {
    const region = one('#announcements');
    if (region) region.textContent = language === 'en' ? en : es;
  };

  const backToTop = doc.createElement('button');
  backToTop.type = 'button';
  backToTop.className = 'back-to-top';
  backToTop.hidden = true;
  backToTop.dataset.labelEs = 'Volver arriba';
  backToTop.dataset.labelEn = 'Back to top';
  backToTop.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20V4m-6 6 6-6 6 6"/></svg>';
  doc.body.append(backToTop);

  function updateCount() {
    const cards = all('.archive-grid .project-card');
    const count = cards.filter(card => !card.hidden).length;
    const target = one('#result-count');
    if (target) target.textContent = language === 'es'
      ? `${count} ${count === 1 ? 'proyecto' : 'proyectos'}`
      : `${count} ${count === 1 ? 'project' : 'projects'}`;
  }

  function setLanguage(next, userAction = false) {
    language = next;
    doc.documentElement.lang = next;
    all('[data-set-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.setLanguage === next)));
    all('[data-label-es]').forEach(element => element.setAttribute('aria-label', element.dataset[next === 'en' ? 'labelEn' : 'labelEs']));
    backToTop.title = backToTop.getAttribute('aria-label');
    all('[data-alt-es]').forEach(element => element.alt = element.dataset[next === 'en' ? 'altEn' : 'altEs']);
    const title = doc.body.dataset[next === 'en' ? 'titleEn' : 'titleEs'];
    if (title) doc.title = title;
    if (userAction) storage.set('ana-portfolio-language', next);
    updateCount();
    if (userAction) announce('Idioma cambiado a castellano.', 'Language changed to English.');
  }
  all('[data-set-language]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.setLanguage, true)));
  setLanguage(language);

  one('.skip-link')?.addEventListener('click', event => {
    const main = one('#main');
    if (!main) return;
    event.preventDefault();
    main.setAttribute('tabindex', '-1');
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: 'start', behavior: 'instant' });
  });

  // Menú móvil: navegación real, cierre por Escape y devolución del foco.
  const menuToggle = one('.menu-toggle');
  const navigation = one('#primary-nav');
  const closeMenu = (returnFocus = false) => {
    if (!menuToggle || !navigation) return;
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    if (returnFocus) menuToggle.focus();
  };
  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  });
  navigation?.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  doc.addEventListener('click', event => {
    if (menuToggle?.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) closeMenu();
  });
  doc.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  // Barra Volver fija bajo la navegación, solo en fichas de proyectos.
  const projectBreadcrumb = one('.project-page .project-top > .breadcrumbs');
  const projectMain = one('.project-page > main');
  if (projectBreadcrumb && projectMain) {
    const projectBackBar = doc.createElement('div');
    projectBackBar.className = 'project-back-bar';
    projectBreadcrumb.classList.add('wrap');
    const nextProject = one('.next-project a.pill');
    if (nextProject) {
        const nextLink = nextProject.cloneNode(true);
        nextLink.className = 'project-back project-next-link';

        nextLink.insertAdjacentHTML('beforeend',
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>'
        );

        projectBreadcrumb.append(nextLink);
    }
    projectBackBar.append(projectBreadcrumb);
    projectMain.before(projectBackBar);
    doc.documentElement.classList.add('has-project-back-bar');
  }

  // Volver a la página anterior del portfolio; una entrada directa vuelve al listado.
  // Navegación al proyecto anterior
const projectOrder = [
    ['material-girl.html', 'Material Girl', 'Material Girl'],
    ['mum.html', 'Mum', 'Mum'],
    ['friends.html', 'Friends', 'Friends'],
    ['modelado-3d.html', 'Modelado 3D', '3D Modeling'],
    ['videomapping.html', 'Videomapping', 'Videomapping'],
    ['motion-graphics.html', 'Motion Graphics', 'Motion Graphics'],
    ['animacion-3d.html', 'Animación 3D', '3D Animation'],
    ['produccion-audiovisual.html', 'Producción audiovisual', 'Audiovisual Production'],
    ['ux-ui.html', 'User Experience', 'User Experience']
];

const currentProject = location.pathname.split('/').pop();
const currentIndex = projectOrder.findIndex(
    project => project[0] === currentProject
);

const backLink = one('[data-project-back]');

if (backLink && currentIndex !== -1) {
    const previous = projectOrder[
        (currentIndex - 1 + projectOrder.length) % projectOrder.length
    ];

    backLink.href = previous[0];

    one('[data-lang="es"]', backLink).textContent =
        'Volver / ' + previous[1];

    one('[data-lang="en"]', backLink).textContent =
        'Back / ' + previous[2];

    backLink.dataset.labelEs = 'Volver a ' + previous[1];
    backLink.dataset.labelEn = 'Back to ' + previous[2];

    backLink.setAttribute(
        'aria-label',
        language === 'en'
            ? backLink.dataset.labelEn
            : backLink.dataset.labelEs
    );

    all('.breadcrumbs > span').forEach(span => span.remove());
}

  // Solo aparece tras desplazarse; vuelve al inicio y deja el foco en la cabecera.
  let topFrame = 0;
  const updateBackToTop = () => {
    topFrame = 0;
    backToTop.hidden = window.scrollY < Math.max(480, window.innerHeight * .6);
  };
  const scheduleTopUpdate = () => {
    if (!topFrame) topFrame = requestAnimationFrame(updateBackToTop);
  };
  window.addEventListener('scroll', scheduleTopUpdate, { passive: true });
  window.addEventListener('resize', scheduleTopUpdate);
  window.addEventListener('pageshow', scheduleTopUpdate);
  updateBackToTop();
  backToTop.addEventListener('click', () => {
    closeMenu();
    one('.site-header .brand')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  });

  // Filtros con botones accesibles y URL compartible, sin ocultar contenido sin JS.
  function filterProjects(filter, updateUrl = true) {
    const buttons = all('[data-filter]');
    if (!buttons.some(button => button.dataset.filter === filter)) filter = 'all';
    activeFilter = filter;
    all('.archive-grid .project-card').forEach(card => {
      card.hidden = filter !== 'all' && !card.dataset.categories.split(' ').includes(filter);
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    updateCount();
    if (updateUrl) {
      try { history.replaceState(null, '', filter === 'all' ? location.pathname + location.search : `#${filter}`); } catch { /* file:// */ }
      announce(one('#result-count')?.textContent || '', one('#result-count')?.textContent || '');
    }
  }
  all('[data-filter]').forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
  if (one('.archive-grid')) {
    filterProjects(location.hash.slice(1) || 'all', false);
    window.addEventListener('hashchange', () => filterProjects(location.hash.slice(1) || 'all', false));
  }

// Reproductores de YouTube

const youtubeVideos = {
    'QB-bNFaScVJ': 'nDIHro_OFEU', // Material Girl
    'TJLKyehHP3R': 'j84QfHSv7H4', // Verano 2020
    '6q5tQoJRhuu': 'l26p7lqaN0M', // Mami
    '2fJRqMxRBGA': 'GhqnzMQrmUk', // Snake
    'MufcF_GCfLg': '1KYtz7RAT_Y', // Fachada
    'Po6A3y796tI': 'fs4ekVbJLlw', // Fotosintesis
    'DzUHbvUqBnZ': 'FIngn44ozqg', // Abeja
    '4IeRnyG3425': 'q1I45TYkdr0', // Puppet
    'EyGiy-fmMDY': 'Mz_IHrFm9Bg', // Equip
    '2DqQkLxjrUy': 'oYhF642wjV0', // I Love BCN
    '4ywRqLXdd43': 'LTxk1YmCxwE', // Shrek
    'NTbn2Ju2TE-': 'gCRBQjYfEPU', // Promo
    'SDsn9gypLG_': '3RxHPzAH0yE', // MotoGP
    'Gfig77Pwvae': 'eNKC9kfAmAg', // Walk
    'L5j-Sr7yIGI': 'HTDf-_oIxpw', // Bola
    '4cqwaaLQqiP': 'DVZwJAYLXmc'  // Pendulum
};

all('.video-launch').forEach(button => {

    const oldId = button.dataset.videoSrc
        ?.match(/\/ccv\/([^/]+)\/embed/)?.[1];

    const videoId = youtubeVideos[oldId];

    if (!videoId) return;

    const link = button.closest('.video-block')
        ?.querySelector('.video-caption a');

    if (link) {
        link.href = 'https://youtu.be/' + videoId;
    }

    button.addEventListener('click', () => {

        const frame = doc.createElement('iframe');

        frame.src =
            'https://www.youtube-nocookie.com/embed/' +
            videoId + '?autoplay=1&rel=0';

        frame.title = button.getAttribute('aria-label');

        frame.allow =
            'autoplay; encrypted-media; fullscreen; picture-in-picture';

        frame.allowFullscreen = true;

        frame.referrerPolicy =
            'strict-origin-when-cross-origin';

        frame.setAttribute('tabindex', '0');

        button.parentElement.replaceChildren(frame);

        frame.focus();

    });
});

  // Visor fotográfico nativo: foco contenido en el diálogo, Escape y teclas laterales.
  const lightbox = one('#lightbox');
  const gallery = all('[data-lightbox]');
  let photoIndex = 0;
  let lastPhoto = null;
  const showPhoto = index => {
    photoIndex = (index + gallery.length) % gallery.length;
    const link = gallery[photoIndex];
    const source = one('img', link);
    const image = one('.lightbox-image', lightbox);
    image.src = link.href;
    image.alt = source.alt;
    one('.lightbox-counter', lightbox).textContent = `${photoIndex + 1} / ${gallery.length}`;
  };
  gallery.forEach((link, index) => link.addEventListener('click', event => {
    if (!lightbox?.showModal) return;
    event.preventDefault();
    lastPhoto = link;
    showPhoto(index);
    lightbox.showModal();
    doc.body.classList.add('dialog-open');
    one('[data-close-lightbox]', lightbox).focus();
  }));
  if (lightbox) {
    one('[data-close-lightbox]', lightbox)?.addEventListener('click', () => lightbox.close());
    one('[data-previous-photo]', lightbox)?.addEventListener('click', () => showPhoto(photoIndex - 1));
    one('[data-next-photo]', lightbox)?.addEventListener('click', () => showPhoto(photoIndex + 1));
    lightbox.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(photoIndex - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(photoIndex + 1); }
    });
    lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('close', () => { doc.body.classList.remove('dialog-open'); lastPhoto?.focus(); });
  }

  // No se simula un envío: se usa el formulario existente o el correo configurado.
  const config = window.PORTFOLIO_CONFIG || {};
  const email = typeof config.contactEmail === 'string' ? config.contactEmail.trim() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  all('[data-contact-link]').forEach(link => {
    if (validEmail) {
      link.href = `mailto:${encodeURIComponent(email)}`;
      link.removeAttribute('target');
      all('[data-contact-email]', link).forEach(label => label.textContent = email);
    } else {
      link.href = config.contactUrl || 'https://anarodriguezpiqu.myportfolio.com/contact';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
  });
  all('[data-contact-fallback]').forEach(element => { element.hidden = validEmail; });
  all('[data-contact-direct]').forEach(element => { element.hidden = !validEmail; });
})();

// Compactar el menu al bajar por los proyectos

(() => {
    const root = document.documentElement;

    if (!root.classList.contains('has-project-back-bar')) return;

    function updateHeader() {
        const y = window.scrollY;

        if (y > 140) {
            root.classList.add('project-header-compact');
        } else if (y < 40) {
            root.classList.remove('project-header-compact');
        }
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('pageshow', updateHeader);

    updateHeader();
})();
