(() => {
  'use strict';

  const motionButton = document.querySelector('.motion-button');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const sections = document.querySelectorAll('[data-motion]');
  let manuallyPaused = false;

  // The visible label changes for the system preference only. aria-pressed
  // communicates the state when the visitor controls the toggle.
  function applyMotionPreference() {
    const paused = manuallyPaused || reducedMotion.matches;
    document.documentElement.toggleAttribute('data-motion-paused', paused || document.hidden);
    motionButton.disabled = reducedMotion.matches;
    motionButton.textContent = reducedMotion.matches ? 'Reduced motion' : 'Pause motion';
    motionButton.setAttribute('aria-pressed', String(paused));
  }

  motionButton.addEventListener('click', () => {
    manuallyPaused = !manuallyPaused;
    applyMotionPreference();
  });

  reducedMotion.addEventListener('change', applyMotionPreference);
  document.addEventListener('visibilitychange', applyMotionPreference);

  // Pause off-screen scenes to avoid animating all five sections at once.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-idle', !entry.isIntersecting);
      }
    });
    sections.forEach((section) => observer.observe(section));
  }

  applyMotionPreference();
  motionButton.hidden = false;

  const lightbox = document.querySelector('.lightbox');
  const fullImage = lightbox.querySelector('img');
  let imageTrigger;

  // Each screenshot is a normal link if JavaScript or native dialogs are unavailable.
  if (typeof lightbox.showModal !== 'function') return;

  document.querySelectorAll('.image-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      imageTrigger = link;
      fullImage.src = link.href;
      fullImage.alt = link.querySelector('img').alt;
      lightbox.showModal();
    });
  });

  lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('close', () => imageTrigger?.focus());
})();
