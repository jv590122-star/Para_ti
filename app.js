const CARDS_DATA = [
  {
    id: 1,
    src: "data:image/svg+xml;utf8," + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <path d="M37 99 59 59M84 99 60 59M60 99 60 54" stroke="#9eaa83" stroke-width="3" stroke-linecap="round"/>
        <path d="M48 80c-12-10-19-3-18 4 9 2 14 1 18-4Zm25 2c12-10 19-3 18 4-9 2-14 1-18-4Zm-13 8c-11-8-17-2-16 5 8 2 13 0 16-5Z" fill="#9eaa83"/>
        <path d="M32 73h56l-16 32H48L32 73Z" fill="#e7a9b5"/>
        <path d="M46 81h28" stroke="#f2c3ca" stroke-width="3" stroke-linecap="round"/>
        <g fill="#e7a9b5">
          <circle cx="37" cy="37" r="8"/><circle cx="27" cy="45" r="8"/><circle cx="47" cy="45" r="8"/><circle cx="37" cy="55" r="8"/>
          <circle cx="60" cy="25" r="8"/><circle cx="50" cy="33" r="8"/><circle cx="70" cy="33" r="8"/><circle cx="60" cy="43" r="8"/>
          <circle cx="83" cy="39" r="8"/><circle cx="73" cy="47" r="8"/><circle cx="93" cy="47" r="8"/><circle cx="83" cy="57" r="8"/>
        </g>
        <circle cx="37" cy="46" r="4" fill="#e6c997"/><circle cx="60" cy="34" r="4" fill="#e6c997"/><circle cx="83" cy="48" r="4" fill="#e6c997"/>
      </svg>
    `),
    alt: "Un ramo de flores en tonos rosados",
    title: "Qué alegría",
    message: "Después de tanto tiempo, saber que estás de vuelta alegra el corazón. Ojalá el tiempo que pases aquí te regale momentos preciosos."
  },
  {
    id: 2,
    src: "data:image/svg+xml;utf8," + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <path d="M15 54 60 17l45 37" fill="none" stroke="#e6c997" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M24 50v51h72V50L60 21 24 50Z" fill="#f7f0e9"/>
        <path d="M52 69a8 8 0 0 1 16 0v32H52V69Z" fill="#c98e9b"/>
        <circle cx="64" cy="84" r="1.8" fill="#e6c997"/>
        <path d="M35 64h10v12H35zM77 64h10v12H77z" fill="#d9b8ad"/>
        <path d="M18 45 60 10l42 35" fill="none" stroke="#e7a9b5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="m94 22 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#e6c997"/>
      </svg>
    `),
    alt: "Una casita acogedora con la puerta abierta",
    title: "Se te extrañaba",
    message: "Hay personas cuya presencia se extraña más de lo que uno dice. Es un gusto y una alegría saber que estás de regreso una ves más."
  },
  {
    id: 3,
    src: "data:image/svg+xml;utf8," + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
        <path d="M20 39 60 16l40 23v55H20V39Z" fill="#f7f0e9"/>
        <path d="m20 39 40 31 40-31" fill="#e7a9b5"/>
        <path d="m20 94 29-34M100 94 71 60" fill="none" stroke="#c98e9b" stroke-width="3"/>
        <path d="M60 40c-5-9-18-5-14 4 2 5 14 12 14 12s12-7 14-12c4-9-9-13-14-4Z" fill="#c98e9b"/>
        <path d="M29 101h62" stroke="#e6c997" stroke-width="3" stroke-linecap="round"/>
        <circle cx="93" cy="25" r="2" fill="#e6c997"/><circle cx="101" cy="18" r="1.5" fill="#e6c997"/>
      </svg>
    `),
    alt: "Una carta anónima con un corazón",
    title: "Un deseo sincero",
    message: "Este pequeño mensaje no lleva nombre, solo un deseo sincero: que te sientas bienvenida, querida y rodeada de las personas que te quieren y desean lo mejor para ti."
  }
];

const viewIntro = document.getElementById("view-intro");
const viewCards = document.getElementById("view-cards");
const viewDetail = document.getElementById("view-detail");
const heroTyped = document.getElementById("hero-typed");
const cardsGrid = document.getElementById("cards-grid");
const focusedCard = document.getElementById("focused-card");
const messageTyped = document.getElementById("message-typed");

let typingTimer = null;

function switchView(target) {
  [viewIntro, viewCards, viewDetail].forEach((v) => v.classList.remove("active"));
  target.classList.add("active");
}

function typeText(el, text, speed = 55) {
  clearInterval(typingTimer);
  el.textContent = "";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = text;
    return;
  }

  let i = 0;
  typingTimer = setInterval(() => {
    el.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) {
      clearInterval(typingTimer);
    }
  }, speed);
}

function startIntroTyping() {
  const fullText = heroTyped.dataset.text || "Bienvenida de vuelta";
  typeText(heroTyped, fullText, 120);
}

function initIntroFireworks() {
  const canvas = document.getElementById("intro-fireworks-canvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const labels = ["KATY", "BIENVENIDA"];
  const colors = ["#ff6688", "#ffc0cf", "#f0cf8c", "#b58cff", "#ffffff"];
  let fireworks = [];
  let particles = [];
  let nextLaunch = 0;
  let animationFrame = null;

  function resize() {
    const rect = viewIntro.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * scale);
    canvas.height = Math.round(rect.height * scale);
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }

  function launch() {
    const rect = viewIntro.getBoundingClientRect();
    const targetX = rect.width * (0.18 + Math.random() * 0.64);
    const targetY = rect.height * (0.05 + Math.random() * 0.05);
    fireworks.push({
      x: rect.width * (0.25 + Math.random() * 0.5),
      y: rect.height + 12,
      targetX,
      targetY,
      color: colors[Math.floor(Math.random() * colors.length)],
      progress: 0,
      speed: 0.018 + Math.random() * 0.014
    });
  }

  function explode(firework) {
    const particleCount = reduceMotion ? 18 : 58;
    for (let i = 0; i < particleCount; i += 1) {
      const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.18;
      const velocity = 1.2 + Math.random() * 3.8;
      particles.push({
        x: firework.targetX,
        y: firework.targetY,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        gravity: 0.035,
        friction: 0.985,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: firework.color,
        size: 1 + Math.random() * 2
      });
    }

    if (Math.random() < 0.62) {
      particles.push({
        text: labels[Math.floor(Math.random() * labels.length)],
        x: firework.targetX,
        y: firework.targetY,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.42,
        gravity: 0.012,
        friction: 0.99,
        life: 1,
        decay: 0.009,
        color: firework.color,
        textParticle: true
      });
    }
  }

  function draw(timestamp = 0) {
    const rect = viewIntro.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);

    if (viewIntro.classList.contains("active") && timestamp >= nextLaunch) {
      launch();
      nextLaunch = timestamp + (reduceMotion ? 2200 : 680 + Math.random() * 680);
    }

    fireworks = fireworks.filter((firework) => {
      firework.progress = Math.min(1, firework.progress + firework.speed);
      const eased = 1 - Math.pow(1 - firework.progress, 3);
      const x = firework.x + (firework.targetX - firework.x) * eased;
      const y = firework.y + (firework.targetY - firework.y) * eased;

      ctx.beginPath();
      ctx.fillStyle = firework.color;
      ctx.shadowColor = firework.color;
      ctx.shadowBlur = 12;
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (firework.progress >= 1) {
        explode(firework);
        return false;
      }
      return true;
    });

    particles = particles.filter((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life -= particle.decay;
      particle.vx *= particle.friction;
      particle.vy = particle.vy * particle.friction + particle.gravity;

      ctx.globalAlpha = Math.max(0, particle.life);
      ctx.fillStyle = particle.color;
      ctx.shadowColor = particle.color;
      ctx.shadowBlur = particle.textParticle ? 18 : 8;

      if (particle.textParticle) {
        const fontSize = Math.max(18, Math.min(28, rect.width * 0.045));
        ctx.font = `700 ${fontSize}px 'DM Sans', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(particle.text, particle.x, particle.y);
      } else {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }
      return particle.life > 0;
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    animationFrame = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();

  return () => {
    cancelAnimationFrame(animationFrame);
    window.removeEventListener("resize", resize);
  };
}

function renderCards() {
  cardsGrid.innerHTML = "";
  CARDS_DATA.forEach((card) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card-item";
    btn.setAttribute("aria-label", `${card.title}: ${card.alt}`);

    const img = document.createElement("img");
    img.src = card.src;
    img.alt = "";

    const title = document.createElement("span");
    title.className = "card-title";
    title.textContent = card.title;
    btn.appendChild(img);
    btn.appendChild(title);
    btn.addEventListener("click", () => openCardDetail(card));
    cardsGrid.appendChild(btn);
  });
}

function openCardDetail(card) {
  const img = document.createElement("img");
  img.src = card.src;
  img.alt = card.alt;
  focusedCard.replaceChildren(img);
  switchView(viewDetail);
  typeText(messageTyped, card.message, 45);
}

document.getElementById("btn-next-intro").addEventListener("click", () => {
  tryPlayBackgroundAudio();
  renderCards();
  switchView(viewCards);
});

document.getElementById("btn-back-intro").addEventListener("click", () => {
  switchView(viewIntro);
  startIntroTyping();
});

document.getElementById("btn-back-cards").addEventListener("click", () => {
  clearInterval(typingTimer);
  renderCards();
  switchView(viewCards);
});

(function initStars() {
  const canvas = document.getElementById("stars-canvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const starColors = ["255, 255, 255", "255, 192, 207", "240, 207, 140"];
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 72 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      a: Math.random(),
      da: (Math.random() * 0.004 + 0.002) * (Math.random() < 0.5 ? -1 : 1),
      color: starColors[Math.floor(Math.random() * starColors.length)]
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.a += s.da;
      if (s.a <= 0.1 || s.a >= 0.9) s.da *= -1;
      ctx.fillStyle = `rgba(${s.color}, ${s.a.toFixed(2)})`;
      ctx.shadowColor = `rgba(${s.color}, ${s.a.toFixed(2)})`;
      ctx.shadowBlur = s.r > 1.35 ? 10 : 0;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    if (!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

const backgroundAudio = document.getElementById("background-audio");

function tryPlayBackgroundAudio() {
  backgroundAudio.play()
    .then(() => {
      window.removeEventListener("pointerdown", tryPlayBackgroundAudio);
      window.removeEventListener("keydown", tryPlayBackgroundAudio);
    })
    .catch((error) => {
      if (error.name !== "NotAllowedError") {
        console.error("No se pudo reproducir la música de fondo.", error);
        return;
      }

      window.addEventListener("pointerdown", tryPlayBackgroundAudio, { once: true });
      window.addEventListener("keydown", tryPlayBackgroundAudio, { once: true });
    });
}

tryPlayBackgroundAudio();
startIntroTyping();
initIntroFireworks();