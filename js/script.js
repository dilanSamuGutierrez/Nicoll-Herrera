document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.hero-ticker');
  if (!container) return;
  const track = container.querySelector('.ticker-track');
  if (!track) return;

  // Aquí va TODO tu JS del ticker
  let speed = 0.6;
  let pos = 0;

  const originalItems = Array.from(track.children).map(n => n.cloneNode(true));

  const getGap = () => parseFloat(getComputedStyle(track).gap) || 18;

  function fillTicker() {
    track.innerHTML = '';
    originalItems.forEach(n => track.appendChild(n.cloneNode(true)));
    const containerWidth = container.offsetWidth;
    let guard = 0;
    while (track.scrollWidth < containerWidth * 2 && guard < 50) {
      originalItems.forEach(n => track.appendChild(n.cloneNode(true)));
      guard++;
    }
  }

  fillTicker();

  let paused = false;
  container.addEventListener('mouseenter', () => paused = true);
  container.addEventListener('mouseleave', () => paused = false);

  function step() {
    if (!paused) {
      pos -= speed;
      track.style.transform = `translateX(${pos}px)`;

      const first = track.children[0];
      if (first) {
        const firstRect = first.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        if (firstRect.right < containerRect.left - 1) {
          pos += first.offsetWidth + getGap();
          track.appendChild(first);
          track.style.transform = `translateX(${pos}px)`;
        }
      }
    }
    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
});

ScrollReveal({
  distance: "40px",
  duration: 900,
  easing: "ease-out",
  reset: false
});

/* Texto principal */
ScrollReveal().reveal(".hero-content .eyebrow", {
  origin: "top",
  delay: 100
});

ScrollReveal().reveal(".hero-title", {
  origin: "left",
  delay: 200
});

ScrollReveal().reveal(".hero-desc", {
  origin: "left",
  delay: 300
});

ScrollReveal().reveal(".hero-ctas a", {
  origin: "bottom",
  distance: "20px",
  duration: 600,
  interval: 120,
  delay: 400,
  easing: "ease-out",
  reset: false,
  afterReveal: function (el) {
    el.style.transform = "none";
  }
});

/* Badges */
ScrollReveal().reveal(".badges .badge", {
  origin: "bottom",
  interval: 100,
  delay: 550
});

/* Imagen */
ScrollReveal().reveal(".hero-media", {
  origin: "right",
  delay: 250
});

/* Ticker */
ScrollReveal().reveal(".hero-ticker", {
  origin: "bottom",
  delay: 600
});


/* PERFIL - ABOUT */
ScrollReveal().reveal(".profile-media", {
  origin: "left",
  distance: "40px",
  duration: 900,
  delay: 150,
  easing: "ease-out",
  reset: false
});

/* Imagen principal */
ScrollReveal().reveal(".profile-img", {
  origin: "bottom",
  distance: "30px",
  duration: 900,
  delay: 250
});

/* Badges sobre la imagen */
ScrollReveal().reveal(".img-badge", {
  origin: "bottom",
  distance: "20px",
  duration: 700,
  interval: 120,
  delay: 400
});

/* Contenido texto */
ScrollReveal().reveal(".profile-content .eyebrow", {
  origin: "top",
  delay: 150
});

ScrollReveal().reveal(".profile-name", {
  origin: "right",
  delay: 250
});

ScrollReveal().reveal(".profile-role", {
  origin: "right",
  delay: 300
});

ScrollReveal().reveal(".profile-desc", {
  origin: "right",
  delay: 380
});

/* Botones */
ScrollReveal().reveal(".profile-ctas a", {
  origin: "bottom",
  interval: 140,
  delay: 480
});

/* Stats */
ScrollReveal().reveal(".profile-stats .stat", {
  origin: "bottom",
  interval: 160,
  delay: 620
});

/* HABILIDADES TÉCNICAS */
ScrollReveal().reveal(".skills-eyebrow", {
  origin: "top",
  distance: "20px",
  duration: 800,
  delay: 100,
  reset: false
});

ScrollReveal().reveal(".skills-title", {
  origin: "top",
  distance: "30px",
  duration: 900,
  delay: 200
});

ScrollReveal().reveal(".skills-grid .skill", {
  origin: "bottom",
  distance: "30px",
  duration: 800,
  interval: 120,
  delay: 300
});

/* EXPERIENCIA LABORAL */
ScrollReveal().reveal(".experience-section .section-eyebrow", {
  origin: "top",
  distance: "20px",
  duration: 800,
  delay: 100
});

ScrollReveal().reveal(".experience-section .section-title", {
  origin: "top",
  distance: "30px",
  duration: 900,
  delay: 200
});

/* Card completa */
ScrollReveal().reveal(".experience-card", {
  origin: "bottom",
  distance: "40px",
  duration: 900,
  delay: 300
});

/* Imagen */
ScrollReveal().reveal(".experience-image", {
  origin: "left",
  distance: "40px",
  duration: 900,
  delay: 400
});

/* Texto */
ScrollReveal().reveal(".experience-content", {
  origin: "right",
  distance: "40px",
  duration: 900,
  delay: 450
});

/* SOFT SKILLS */
ScrollReveal().reveal(".softwrap-eyebrow", {
  origin: "top",
  distance: "20px",
  duration: 800,
  delay: 100,
  reset: false
});

ScrollReveal().reveal(".softwrap-title", {
  origin: "top",
  distance: "30px",
  duration: 900,
  delay: 180
});

ScrollReveal().reveal(".softwrap-description", {
  origin: "left",
  distance: "30px",
  duration: 900,
  delay: 260
});

ScrollReveal().reveal(".softwrap-chips .soft-chip", {
  origin: "bottom",
  distance: "20px",
  duration: 700,
  interval: 110,
  delay: 380
});

ScrollReveal().reveal(".softwrap-media", {
  origin: "right",
  distance: "40px",
  duration: 900,
  delay: 300
});

/* CTA CONTACTO */
ScrollReveal().reveal(".reachout-title", {
  origin: "top",
  distance: "20px",
  duration: 800,
  delay: 100
});

ScrollReveal().reveal(".reachout-text", {
  origin: "bottom",
  distance: "25px",
  duration: 900,
  delay: 200
});


ScrollReveal().reveal(
  ".softwrap-section, .reachout-section",
  { viewOffset: { top: 80 } }
);

