import './style.css';

// ===== LOVE MESSAGES for heart click =====
const loveMessages = [
  "¡Te amo, Lili! 💕",
  "Eres mi todo ❤️",
  "Mi corazón es tuyo 💖",
  "Cada día te amo más 💗",
  "Eres perfecta para mí ✨",
  "Mi vida contigo es un sueño 🌙",
  "Tu amor me hace volar 🦋",
  "Eres mi persona favorita 💝",
  "Gracias por existir 🌹",
  "Te amaré por siempre ♾️",
  "Eres mi sol ☀️",
  "Mi refugio eres tú 🏡",
  "Tu sonrisa me enamora 😍",
  "Contigo todo es mejor 💫",
  "Mi alma gemela 🔥",
  "Eres mi estrella ⭐",
  "Mi princesa hermosa 👑",
  "Te quiero hasta el infinito ∞",
  "Eres el amor de mi vida 💘",
  "Mi felicidad eres tú 🎀"
];

// ===== FLOATING HEARTS BACKGROUND =====
function createFloatingHeart() {
  const container = document.getElementById('hearts-bg');
  if (!container) return;

  const heart = document.createElement('span');
  const hearts = ['❤️', '💕', '💗', '💖', '💝', '♥', '🩷', '🩵'];
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.classList.add('floating-heart');
  heart.style.left = Math.random() * 100 + '%';
  heart.style.fontSize = (Math.random() * 20 + 12) + 'px';
  heart.style.animationDuration = (Math.random() * 8 + 8) + 's';

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 16000);
}

setInterval(createFloatingHeart, 600);

// ===== SPARKLE CURSOR EFFECT =====
let sparkleThrottle = 0;
document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - sparkleThrottle < 80) return;
  sparkleThrottle = now;

  const container = document.getElementById('sparkle-container');
  if (!container) return;

  const sparkle = document.createElement('span');
  const sparkles = ['✨', '💕', '♥', '⭐', '💖'];
  sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
  sparkle.classList.add('sparkle');
  sparkle.style.left = e.clientX + 'px';
  sparkle.style.top = e.clientY + 'px';

  container.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 800);
});

// ===== INTRO ENVELOPE =====
const openBtn = document.getElementById('open-btn');
const introScreen = document.getElementById('intro');
const mainContent = document.getElementById('main-content');

if (openBtn && introScreen && mainContent) {
  openBtn.addEventListener('click', () => {
    // Envelope open animation
    const envelope = document.getElementById('envelope');
    if (envelope) {
      envelope.querySelector('.envelope-flap').style.transform = 'rotateX(180deg)';
    }

    setTimeout(() => {
      introScreen.classList.add('fade-out');
      mainContent.classList.remove('hidden');

      setTimeout(() => {
        introScreen.style.display = 'none';
      }, 800);
    }, 500);
  });
}

// ===== INTERACTIVE HEART COUNTER =====
let loveCount = 0;
const bigHeart = document.getElementById('big-heart');
const loveCounter = document.getElementById('love-counter');
const heartMessages = document.getElementById('heart-messages');

if (bigHeart && loveCounter && heartMessages) {
  bigHeart.addEventListener('click', () => {
    loveCount++;
    loveCounter.textContent = loveCount;

    // Create burst of mini hearts
    for (let i = 0; i < 6; i++) {
      createBurstHeart(bigHeart);
    }

    // Show random love message
    const msg = document.createElement('div');
    msg.classList.add('heart-message-popup');
    msg.textContent = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    heartMessages.innerHTML = '';
    heartMessages.appendChild(msg);

    // Scale animation
    bigHeart.style.transform = 'scale(1.3)';
    setTimeout(() => {
      bigHeart.style.transform = 'scale(1)';
    }, 150);
  });
}

function createBurstHeart(parent) {
  const heart = document.createElement('span');
  const hearts = ['❤️', '💕', '💗', '💖'];
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.position = 'fixed';
  heart.style.pointerEvents = 'none';
  heart.style.fontSize = (Math.random() * 16 + 12) + 'px';
  heart.style.zIndex = '100';

  const rect = parent.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 2;

  heart.style.left = startX + 'px';
  heart.style.top = startY + 'px';

  const angle = Math.random() * Math.PI * 2;
  const distance = Math.random() * 100 + 50;
  const targetX = Math.cos(angle) * distance;
  const targetY = Math.sin(angle) * distance;

  heart.style.transition = 'all 0.8s ease-out';
  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = `translate(${targetX}px, ${targetY}px) scale(0)`;
    heart.style.opacity = '0';
  });

  setTimeout(() => heart.remove(), 800);
}

// ===== SCROLL REVEAL ANIMATIONS =====
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
        }
      });
    },
    { threshold: 0.15 }
  );

  // Reason cards
  document.querySelectorAll('.reason-card').forEach((card) => {
    observer.observe(card);
  });

  // Gallery cards
  document.querySelectorAll('.gallery-card').forEach((card, index) => {
    card.dataset.delay = index * 150;
    observer.observe(card);
  });

  // Promise items
  document.querySelectorAll('.promise-item').forEach((item, index) => {
    item.dataset.delay = index * 200;
    observer.observe(item);
  });
}

// ===== PARALLAX ON HERO =====
function setupParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const heroContent = hero.querySelector('.hero-content');
  const bgHearts = hero.querySelectorAll('.heart-pulse');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroHeight = hero.offsetHeight;

    if (scrolled < heroHeight) {
      const ratio = scrolled / heroHeight;
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - ratio * 1.5;
      }
      bgHearts.forEach((heart, i) => {
        heart.style.transform = `translateY(${scrolled * (0.1 + i * 0.05)}px)`;
      });
    }
  });
}

// ===== TOUCH INTERACTION FOR MOBILE =====
document.addEventListener('touchstart', (e) => {
  const touch = e.touches[0];
  const container = document.getElementById('sparkle-container');
  if (!container) return;

  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      const sparkle = document.createElement('span');
      sparkle.textContent = ['💕', '✨', '💖'][i];
      sparkle.classList.add('sparkle');
      sparkle.style.left = (touch.clientX + (Math.random() * 40 - 20)) + 'px';
      sparkle.style.top = (touch.clientY + (Math.random() * 40 - 20)) + 'px';
      container.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 800);
    }, i * 100);
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  setupScrollReveal();
  setupParallax();

  // Create initial floating hearts
  for (let i = 0; i < 5; i++) {
    setTimeout(createFloatingHeart, i * 300);
  }
});
