const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const closeMenu = document.getElementById("closeMenu");
const overlay = document.getElementById("overlay");
const menuLinks = navMenu.querySelectorAll("a");

// Abrir menu
menuBtn.addEventListener("click", () => {
  navMenu.classList.add("show");
  overlay.classList.add("show");
});

// Fechar menu ao clicar no botão ×
closeMenu.addEventListener("click", () => {
  navMenu.classList.remove("show");
  overlay.classList.remove("show");
});

// Fechar menu ao clicar no overlay
overlay.addEventListener("click", () => {
  navMenu.classList.remove("show");
  overlay.classList.remove("show");
});

// Fechar menu ao clicar em qualquer link
menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
    overlay.classList.remove("show");
  });
});


// ================= CARROSSEL DE DEPOIMENTOS =================
const track = document.getElementById("testimonialTrack");
const dotsContainer = document.getElementById("testimonialDots");
const testimonials = document.querySelectorAll(".testimonial-card");

let index = 0;

// Criar dots do carrossel
testimonials.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToTestimonial(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

// Atualiza o carrossel
function updateCarousel() {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

// Funções de navegação
function nextTestimonial() {
  index = (index + 1) % testimonials.length;
  updateCarousel();
}

function prevTestimonial() {
  index = (index - 1 + testimonials.length) % testimonials.length;
  updateCarousel();
}

function goToTestimonial(i) {
  index = i;
  updateCarousel();
}

// ================= CARROSSEL DE SERVIÇOS =================
let currentService = 0;
const servicesTrack = document.getElementById("servicesTrack");
const services = document.querySelectorAll("#servicesTrack .service");
const servicesDotsContainer = document.getElementById("servicesDots");

// Criar dots para serviços
services.forEach((_, i) => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");

  dot.addEventListener("click", () => {
    currentService = i;
    updateServiceCarousel();
  });

  servicesDotsContainer.appendChild(dot);
});

const servicesDots = servicesDotsContainer.querySelectorAll(".dot");

// Atualiza o carrossel de serviços
function updateServiceCarousel() {
  servicesTrack.style.transform = `translateX(-${currentService * 100}%)`;

  servicesDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentService);
  });
}

// Funções de navegação serviços
function nextService() {
  currentService = (currentService + 1) % services.length;
  updateServiceCarousel();
}

function prevService() {
  currentService = (currentService - 1 + services.length) % services.length;
  updateServiceCarousel();
}

// Inicializa carrossel de serviços
updateServiceCarousel();
