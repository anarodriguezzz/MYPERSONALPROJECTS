/* Elige 1, 2 o 3 fotos por fila. El ancho se reparte automáticamente.
   Cada visita comienza con el valor de data-default-columns del proyecto. */
(() => {
  'use strict';

  document.querySelectorAll('[data-gallery-toolbar]').forEach(toolbar => {
    const grid = document.getElementById(toolbar.dataset.galleryFor);
    if (!grid || !grid.matches('[data-photo-grid]')) return;

    const buttons = [...toolbar.querySelectorAll('[data-gallery-columns]')];
    const allowedColumns = ['1', '2', '3'];
    if (buttons.length !== 3) return;

    // Los iconos no necesitan texto visible; su nombre y ayuda siguen el idioma.
    function updateLabels() {
      const english = document.documentElement.lang === 'en';
      const group = toolbar.querySelector('[role="group"]');
      if (group) group.setAttribute('aria-label', english ? 'Gallery layout' : 'Vista de la galería');
      buttons.forEach(button => {
        const columns = button.dataset.galleryColumns;
        const label = english
          ? `${columns} ${columns === '1' ? 'photo' : 'photos'} per row`
          : `${columns} ${columns === '1' ? 'foto' : 'fotos'} por fila`;
        button.setAttribute('aria-label', label);
        button.title = label;
      });
    }

    function setColumns(value, userAction = false) {
      const columns = allowedColumns.includes(String(value)) ? String(value) : '3';
      grid.style.setProperty('--photo-columns', columns);
      grid.dataset.columns = columns;
      buttons.forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.galleryColumns === columns));
      });

      if (userAction) {
        const announcement = document.getElementById('announcements');
        const english = document.documentElement.lang === 'en';
        if (announcement) announcement.textContent = english
          ? `${columns} ${columns === '1' ? 'photo' : 'photos'} per row.`
          : `${columns} ${columns === '1' ? 'foto' : 'fotos'} por fila.`;
      }
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => setColumns(button.dataset.galleryColumns, true));
      button.addEventListener('keydown', event => {
        let nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
        else if (event.key === 'ArrowLeft') nextIndex = (index + buttons.length - 1) % buttons.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = buttons.length - 1;
        else return;

        event.preventDefault();
        const nextButton = buttons[nextIndex];
        setColumns(nextButton.dataset.galleryColumns, true);
        nextButton.focus({ preventScroll: true });
      });
    });

    setColumns(grid.dataset.defaultColumns);
    updateLabels();
    new MutationObserver(updateLabels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    toolbar.hidden = false;
  });
})();
