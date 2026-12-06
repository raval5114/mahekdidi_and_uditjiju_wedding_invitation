const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 3, 2) * 100}ms`;
  observer.observe(element);
});

const artCarousel = document.querySelector('.art-carousel');

if (artCarousel) {
  const slides = [...artCarousel.querySelectorAll('.art-slide')];
  const dots = [...artCarousel.querySelectorAll('.art-dot')];
  let activeSlide = 0;

  const showSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeSlide;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      dots[slideIndex].classList.toggle('is-active', active);
      dots[slideIndex].setAttribute('aria-current', String(active));
    });
  };

  artCarousel.querySelectorAll('[data-art-step]').forEach((button) => {
    button.addEventListener('click', () => {
      showSlide(activeSlide + Number(button.dataset.artStep));
    });
  });

  dots.forEach((button) => {
    button.addEventListener('click', () => showSlide(Number(button.dataset.artIndex)));
  });

  artCarousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') showSlide(activeSlide + 1);
    if (event.key === 'ArrowLeft') showSlide(activeSlide - 1);
  });

  artCarousel.addEventListener('pointerdown', (event) => {
    artCarousel.dataset.pointerStart = String(event.clientX);
  });

  artCarousel.addEventListener('pointerup', (event) => {
    const start = Number(artCarousel.dataset.pointerStart);
    if (!Number.isFinite(start)) return;
    const delta = event.clientX - start;
    if (Math.abs(delta) > 45) showSlide(activeSlide + (delta < 0 ? 1 : -1));
    delete artCarousel.dataset.pointerStart;
  });

  artCarousel.addEventListener('pointercancel', () => {
    delete artCarousel.dataset.pointerStart;
  });
}

const artworkPanel = document.querySelector('.welcome-art');

if (artworkPanel && window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  artworkPanel.addEventListener('pointermove', (event) => {
    const bounds = artworkPanel.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    artworkPanel.style.setProperty('--tilt-y', (x * 5).toFixed(2) + 'deg');
    artworkPanel.style.setProperty('--tilt-x', (y * -5).toFixed(2) + 'deg');
  });

  artworkPanel.addEventListener('pointerleave', () => {
    artworkPanel.style.setProperty('--tilt-y', '0deg');
    artworkPanel.style.setProperty('--tilt-x', '0deg');
  });
}
