/* Mejora progresiva: las nueve fotos siguen accesibles sin JavaScript. */
(() => {
  'use strict';
  const memories = document.querySelector('[data-personal-memories]');
  if (!memories) return;
  const track = memories.querySelector('[data-memory-track]');
  const cards = [...track.querySelectorAll('.memory-card')];
  const previous = memories.querySelector('[data-memory-previous]');
  const next = memories.querySelector('[data-memory-next]');
  const position = memories.querySelector('[data-memory-position]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  const update = () => {
    frame = 0;
    const bounds = track.getBoundingClientRect();
    const visible = cards.reduce((indexes, card, index) => {
      const box = card.getBoundingClientRect();
      const overlap = Math.min(box.right, bounds.right) - Math.max(box.left, bounds.left);
      if (overlap > box.width * .5) indexes.push(index + 1);
      return indexes;
    }, []);
    if (visible.length) {
      const first = String(visible[0]).padStart(2, '0');
      const last = String(visible.at(-1)).padStart(2, '0');
      position.textContent = `${first === last ? first : `${first}–${last}`} / ${String(cards.length).padStart(2, '0')}`;
    }
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  const scheduleUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
  const move = direction => {
    const box = track.getBoundingClientRect();
    const nearest = cards.reduce((best, card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - box.left);
      return distance < best.distance ? { index, distance } : best;
    }, { index: 0, distance: Infinity });
    const index = Math.max(0, Math.min(cards.length - 1, nearest.index + direction));
    const delta = cards[index].getBoundingClientRect().left - box.left;
    track.scrollBy({ left: delta, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
  };
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', scheduleUpdate, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      track.scrollTo({ left: event.key === 'Home' ? 0 : track.scrollWidth, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    }
  });
  if ('ResizeObserver' in window) new ResizeObserver(scheduleUpdate).observe(track);
  else window.addEventListener('resize', scheduleUpdate, { passive: true });
  memories.setAttribute('data-memory-ready', '');
  update();
})();
