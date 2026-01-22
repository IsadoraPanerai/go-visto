const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", () => {
  alert("Menu mobile (implementar depois)");
});

const track = document.getElementById("testimonialTrack");
const dotsContainer = document.getElementById("testimonialDots");
const testimonials = document.querySelectorAll(".testimonial-card");

let index = 0;

/* Criar dots */
testimonials.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToTestimonial(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function updateCarousel() {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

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
