
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const images = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd",
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e",
  "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a",
  "https://images.unsplash.com/photo-1494526585095-c41746248156"
];

const mainImage = document.getElementById("mainImage");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const thumbnails = document.querySelectorAll(".thumb");

let currentIndex = 0;

function updateImage(index) {

  mainImage.src = images[index];

  thumbnails.forEach((thumb) => {
    thumb.classList.remove("active-thumb");
  });

  thumbnails[index].classList.add("active-thumb");
}
nextBtn.addEventListener("click", () => {

  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  updateImage(currentIndex);
});

prevBtn.addEventListener("click", () => {

  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }

  updateImage(currentIndex);
});

thumbnails.forEach((thumb, index) => {

  thumb.addEventListener("click", () => {

    currentIndex = index;

    updateImage(currentIndex);
  });
});

setInterval(() => {

  currentIndex++;

  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  updateImage(currentIndex);

}, 5000);

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    faqItems.forEach((faq) => {

      if (faq !== item) {
        faq.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});

const revealElements = document.querySelectorAll(
  ".feature-card, .application-card, .faq-item, .brand-item"
);

function revealOnScroll() {

  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((element) => {

    const boxTop = element.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

const contactForm = document.querySelector(".contact-form form");

contactForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const inputs = contactForm.querySelectorAll("input");

  let isValid = true;

  inputs.forEach((input) => {

    if (input.value.trim() === "") {

      input.style.borderColor = "red";

      isValid = false;

    } else {

      input.style.borderColor = "#d1d5db";
    }
  });

  if (isValid) {

    alert("Quote Request Submitted Successfully!");

    contactForm.reset();
  }
});

const galleryImage = document.querySelector(".main-image-wrapper");

galleryImage.addEventListener("mousemove", (e) => {

  const rect = galleryImage.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  mainImage.style.transformOrigin = `${x}px ${y}px`;
});

galleryImage.addEventListener("mouseleave", () => {

  mainImage.style.transformOrigin = "center";
});

let testimonialIndex = 0;

const testimonialCards = document.querySelectorAll(".testimonial-card");

function showTestimonials() {

  testimonialCards.forEach((card, index) => {

    if (index === testimonialIndex) {

      card.style.display = "block";

    } else {

      card.style.display = "none";
    }
  });
}

if (testimonialCards.length > 0) {

  showTestimonials();

  setInterval(() => {

    testimonialIndex++;

    if (testimonialIndex >= testimonialCards.length) {
      testimonialIndex = 0;
    }

    showTestimonials();

  }, 4000);
}


const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.classList.add("scroll-top-btn");

document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "30px";
scrollBtn.style.right = "30px";
scrollBtn.style.width = "50px";
scrollBtn.style.height = "50px";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#2d37a4";
scrollBtn.style.color = "#fff";
scrollBtn.style.fontSize = "22px";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "999";


window.addEventListener("scroll", () => {

  if (window.scrollY > 400) {

    scrollBtn.style.display = "block";

  } else {

    scrollBtn.style.display = "none";
  }
});


scrollBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});