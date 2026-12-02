const heartButton = document.getElementById("heartButton");
const heartLayer = document.getElementById("hearts");

function sendHearts() {
  const symbols = ["♥", "♡", "✦", "💗", "💕"];
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart-particle";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 1.2}s`;
    heart.style.fontSize = `${14 + Math.random() * 22}px`;
    heartLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 4800);
  }
}
heartButton?.addEventListener("click", sendHearts);

const responseMessage = document.getElementById("responseMessage");
document.querySelectorAll(".response-option").forEach((button) => {
  button.addEventListener("click", () => {
    responseMessage.textContent = button.dataset.message;
    responseMessage.classList.remove("message-pop");
    void responseMessage.offsetWidth;
    responseMessage.classList.add("message-pop");
  });
});


// Birthday portrait slideshow: changes automatically, with manual controls.
(() => {
  const slides = Array.from(document.querySelectorAll('.slideshow .slide'));
  const dots = Array.from(document.querySelectorAll('.slide-dot'));
  const previous = document.querySelector('.slide-arrow.previous');
  const next = document.querySelector('.slide-arrow.next');
  if (!slides.length) return;
  let current = 0, timer;
  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    dots.forEach((dot, i) => { dot.classList.toggle('active', i === current); dot.setAttribute('aria-current', i === current ? 'true' : 'false'); });
  };
  const restart = () => { window.clearInterval(timer); timer = window.setInterval(() => show(current + 1), 3800); };
  previous?.addEventListener('click', () => { show(current - 1); restart(); });
  next?.addEventListener('click', () => { show(current + 1); restart(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); restart(); }));
  const slideshow = document.querySelector('.slideshow');
  slideshow?.addEventListener('mouseenter', () => window.clearInterval(timer));
  slideshow?.addEventListener('mouseleave', restart);
  slideshow?.addEventListener('focusin', () => window.clearInterval(timer));
  slideshow?.addEventListener('focusout', restart);
  show(0); restart();
})();


// Rotating, subtle full-page background photos.
(() => {
  const backgrounds = Array.from(document.querySelectorAll('.background-photo'));
  if (backgrounds.length < 2) return;
  let current = 0;
  window.setInterval(() => {
    backgrounds[current].classList.remove('bg-active');
    current = (current + 1) % backgrounds.length;
    backgrounds[current].classList.add('bg-active');
  }, 5200);
})();

// Second slideshow lower on the page, with its own arrows and dots.
(() => {
  const slides = Array.from(document.querySelectorAll('.gallery-slide'));
  const dots = Array.from(document.querySelectorAll('.gallery-dot'));
  const previous = document.querySelector('.gallery-prev');
  const next = document.querySelector('.gallery-next');
  if (!slides.length) return;
  let current = 0, timer;
  const show = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('gallery-active', i === current));
    dots.forEach((dot, i) => dot.classList.toggle('gallery-dot-active', i === current));
  };
  const restart = () => { window.clearInterval(timer); timer = window.setInterval(() => show(current + 1), 4200); };
  previous?.addEventListener('click', () => { show(current - 1); restart(); });
  next?.addEventListener('click', () => { show(current + 1); restart(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); restart(); }));
  const gallery = document.querySelector('.gallery-slideshow');
  gallery?.addEventListener('mouseenter', () => window.clearInterval(timer));
  gallery?.addEventListener('mouseleave', restart);
  show(0); restart();
})();
