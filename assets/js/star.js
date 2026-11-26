/* Una pequeña interacción de portada. Sin dependencias ni movimiento continuo. */
(() => {
  'use strict';
  const stage = document.querySelector('[data-star-playground]');
  const button = document.querySelector('[data-interactive-star]');
  if (!stage || !button) return;
  const rotor = button.querySelector('.star-rotor');
  const tilt = button.querySelector('.star-tilt');
  const particles = stage.querySelector('.star-particles');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const palette = ['#1e6470', '#ad5c49', '#5d648f', '#447a68'];
  let turns = 0;
  let frame = 0;

  function spin(direction = 1) {
    turns += direction;
    const index = ((turns % palette.length) + palette.length) % palette.length;
    stage.style.setProperty('--star-color', palette[index]);
    stage.dataset.perspective = String(turns);
    rotor.style.setProperty('--star-turn', `${turns * 137.5 - 12}deg`);
    const announcement = document.getElementById('announcements');
    if (announcement) announcement.textContent = document.documentElement.lang === 'en'
      ? 'A new perspective. Keep exploring.'
      : 'Una nueva perspectiva. Sigue explorando.';
    particles.replaceChildren();
    if (reducedMotion.matches) return;
    for (let i = 0; i < 7; i++) {
      const spark = document.createElement('span');
      spark.className = 'star-spark';
      const angle = ((i / 7) * Math.PI * 2) + turns * .2;
      const distance = 100 + (i % 3) * 28;
      spark.style.setProperty('--spark-x', `${Math.cos(angle) * distance}px`);
      spark.style.setProperty('--spark-y', `${Math.sin(angle) * distance}px`);
      spark.style.setProperty('--spark-rotation', `${turns * 45 + i * 53}deg`);
      particles.append(spark);
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
    }
  }

  button.addEventListener('click', () => spin());
  button.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    spin(event.key === 'ArrowLeft' ? -1 : 1);
  });
  button.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    const bounds = button.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2));
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      tilt.style.transform = `perspective(700px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translate(${x * 5}px, ${y * 5}px)`;
    });
  });
  const resetTilt = () => {
    cancelAnimationFrame(frame);
    tilt.style.transform = '';
  };
  button.addEventListener('pointerleave', resetTilt);
  button.addEventListener('blur', resetTilt);
  reducedMotion.addEventListener('change', () => {
    resetTilt();
    if (reducedMotion.matches) particles.replaceChildren();
  });
})();
