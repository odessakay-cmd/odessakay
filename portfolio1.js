window.addEventListener(
  "DOMContentLoaded",
  (event) => document.body.classList.add("images-ready"),
  { once: true },
);

const background = document.querySelector(".background");
const imageDialog = document.querySelector(".image-dialog");
const dialogImage = document.querySelector(".dialog-image");
const particleSources = [
  "https://github.com/odessakay-cmd/odessakay/blob/main/balltransp.gif?raw=true",
  "https://github.com/odessakay-cmd/odessakay/blob/main/balltransp2.gif?raw=true",
];

document.querySelectorAll(".gallery-image").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    dialogImage.src = image.src;
    dialogImage.alt = image.alt;
    imageDialog.showModal();
  });
});

const carouselSlides = document.querySelectorAll("#frieze .slide");
let currentSlide = 0;

document.querySelectorAll("[data-carousel-direction]").forEach((button) => {
  button.addEventListener("click", () => {
    currentSlide =
      (currentSlide +
        Number(button.dataset.carouselDirection) +
        carouselSlides.length) %
      carouselSlides.length;
    document.querySelector("#frieze").style.transform =
      `translateX(-${currentSlide * 100}%)`;
  });
});

document
  .querySelector(".dialog-close")
  .addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

const cursor = { x: 0, y: 0 };
const particles = Array.from({ length: 6 }, () => {
  const element = document.createElement("img");
  const size = 70 + Math.random() * 40;
  element.className = "particle";
  element.src =
    particleSources[Math.floor(Math.random() * particleSources.length)];
  element.alt = "";
  element.style.width = `${size}px`;
  background.appendChild(element);
  return {
    element,
    size,
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - 0.5) * 0.8,
    vy: (Math.random() - 0.5) * 0.8,
    phase: Math.random() * Math.PI * 2,
    depth: 4 + Math.random() * 10,
  };
});

window.addEventListener("pointermove", (event) => {
  cursor.x = event.clientX / innerWidth - 0.5;
  cursor.y = event.clientY / innerHeight - 0.5;
  background.style.setProperty(
    "--background-transform",
    `translate(${cursor.x * 10}px, ${cursor.y * 10}px)`,
  );
});

let time = 0;
function animate() {
  time += 0.012;
  particles.forEach((particle) => {
    particle.vx *= 0.985;
    particle.vy *= 0.985;
    particle.x += particle.vx;
    particle.y += particle.vy;
    if (particle.x < -particle.size) particle.x = innerWidth;
    if (particle.x > innerWidth) particle.x = -particle.size;
    if (particle.y < -particle.size) particle.y = innerHeight;
    if (particle.y > innerHeight) particle.y = -particle.size;
    const x =
      particle.x +
      Math.sin(time + particle.phase) * 3 +
      cursor.x * particle.depth;
    const y =
      particle.y +
      Math.cos(time * 0.8 + particle.phase) * 3 +
      cursor.y * particle.depth;
    particle.element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
  requestAnimationFrame(animate);
}
animate();
