(() => {
  const scene = document.querySelector('[data-daynight]');
  if (!scene) return;
  const sun = scene.querySelector('[data-sun]');
  const moon = scene.querySelector('[data-moon]');
  const secret = document.getElementById('secret-habit');
  let activePointer = null;
  let startX = 0;
  let deltaX = 0;
  let animating = false;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  const finishGesture = (event) => {
    if (activePointer !== event.pointerId) return;
    const travel = deltaX;
    activePointer = null;
    const control = event.currentTarget;
    control.classList.remove('is-dragging');
    if (Math.abs(travel) < 50 || animating) {
      control.style.removeProperty('--drag-x');
      return;
    }
    const targetNight = control === sun;
    if ((targetNight && document.body.classList.contains('is-night')) || (!targetNight && !document.body.classList.contains('is-night'))) return;
    animating = true;
    scene.classList.add('is-transitioning');
    document.body.classList.toggle('is-night', targetNight);
    const complete = () => {
      sun.hidden = targetNight;
      moon.hidden = !targetNight;
      sun.style.removeProperty('--drag-x');
      moon.style.removeProperty('--drag-x');
      if (secret) secret.hidden = !targetNight;
      scene.classList.remove('is-transitioning');
      animating = false;
    };
    if (reducedMotion.matches) complete();
    else setTimeout(complete, 1150);
  };
  [sun, moon].forEach((control) => {
    control.addEventListener('pointerdown', (event) => {
      if (animating || event.button > 0) return;
      activePointer = event.pointerId;
      startX = event.clientX;
      deltaX = 0;
      control.setPointerCapture(event.pointerId);
      control.classList.add('is-dragging');
    });
    control.addEventListener('pointermove', (event) => {
      if (activePointer !== event.pointerId) return;
      deltaX = event.clientX - startX;
      control.style.setProperty('--drag-x', `${Math.max(-160, Math.min(160, deltaX))}px`);
    });
    control.addEventListener('pointerup', finishGesture);
    control.addEventListener('pointercancel', finishGesture);
    control.addEventListener('lostpointercapture', (event) => {
      if (activePointer === event.pointerId) activePointer = null;
    });
    control.addEventListener('click', () => {
      if (control.dataset.keyboardClick === 'yes') {
        delete control.dataset.keyboardClick;
        if (!animating) {
          deltaX = 100;
          const fake = { pointerId: -1, currentTarget: control };
          activePointer = -1;
          finishGesture(fake);
        }
      }
    });
    control.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') control.dataset.keyboardClick = 'yes';
    });
  });
})();
