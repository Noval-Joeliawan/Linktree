const discordBtn = document.getElementById("discordBtn");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");

discordBtn.addEventListener("click", () => {
  modalOverlay.classList.add("active");
});

closeModalBtn.addEventListener("click", () => {
  modalOverlay.classList.remove("active");
});

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("active");
  }
});

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

(function createStarField() {
  const layer = document.getElementById("starsLayer");
  if (!layer) return;

  const isSmallScreen = window.innerWidth < 600;
  const STAR_COUNT = isSmallScreen ? 70 : 110;
  const STAR_COLORS = ["#ffffff", "#ffffff", "#ffffff", "#EFB6C8", "#A888B5"];
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement("div");
    const sizeRoll = Math.random();
    const size =
      sizeRoll > 0.97 ? 3 : sizeRoll > 0.82 ? 2 : sizeRoll > 0.45 ? 1.5 : 1;
    const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
    const isStatic = prefersReducedMotion || Math.random() < 0.35;

    star.className = "twinkle-star" + (isStatic ? " star-static" : "");
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.top = (Math.random() * 100).toFixed(2) + "%";
    star.style.left = (Math.random() * 100).toFixed(2) + "%";
    star.style.background = color;

    if (size >= 2) {
      star.style.boxShadow = "0 0 5px " + color;
    }

    if (isStatic) {
      star.style.opacity = (0.1 + Math.random() * 0.5).toFixed(2);
    } else {
      star.style.animationDuration =
        (2.4 + Math.random() * 4.6).toFixed(2) + "s";
      star.style.animationDelay = (Math.random() * 8).toFixed(2) + "s";
    }

    fragment.appendChild(star);
  }

  layer.appendChild(fragment);
})();

(function createParticles() {
  if (prefersReducedMotion) return;
  const layer = document.getElementById("particlesLayer");
  if (!layer) return;

  const isSmallScreen = window.innerWidth < 600;
  const PARTICLE_COUNT = isSmallScreen ? 8 : 14;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const particle = document.createElement("div");
    const size = 2 + Math.random() * 2.5;

    particle.className = "particle";
    particle.style.width = size.toFixed(1) + "px";
    particle.style.height = size.toFixed(1) + "px";
    particle.style.left = (Math.random() * 100).toFixed(2) + "%";
    particle.style.setProperty(
      "--p-opacity",
      (0.12 + Math.random() * 0.22).toFixed(2),
    );
    particle.style.setProperty(
      "--p-drift",
      Math.round((Math.random() - 0.5) * 140) + "px",
    );
    particle.style.animationDuration =
      (18 + Math.random() * 22).toFixed(1) + "s";
    particle.style.animationDelay = (Math.random() * -26).toFixed(1) + "s";

    fragment.appendChild(particle);
  }

  layer.appendChild(fragment);
})();
