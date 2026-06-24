const body = document.body;
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const themeToggle = document.querySelector(".theme-toggle");
const backToTop = document.querySelector(".back-to-top");
const heroImages = document.querySelectorAll(".hero-slider img");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const testimonials = document.querySelectorAll(".testimonial");
const dotsWrap = document.querySelector(".slider-dots");
const contactForm = document.querySelector(".contact-form");

let heroIndex = 0;
let testimonialIndex = 0;
let countersStarted = false;

heroImages[0]?.classList.add("active");

// Mobile navigation keeps the menu compact on phones and tablets.
navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("gph-theme", body.classList.contains("dark") ? "dark" : "light");
});

if (localStorage.getItem("gph-theme") === "dark") {
  body.classList.add("dark");
}

// Lightweight hero slider with CSS transitions.
setInterval(() => {
  if (heroImages.length <= 1) return;
  heroImages[heroIndex].classList.remove("active");
  heroIndex = (heroIndex + 1) % heroImages.length;
  heroImages[heroIndex].classList.add("active");
}, 4800);

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const startCounters = () => {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const duration = 1500;
    const startTime = performance.now();

    const tick = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      counter.textContent = value;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = target;
      }
    };

    requestAnimationFrame(tick);
  });
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    if (entries.some((entry) => entry.isIntersecting) && !countersStarted) {
      countersStarted = true;
      startCounters();
    }
  },
  { threshold: 0.35 }
);

counters.forEach((counter) => counterObserver.observe(counter));

// Testimonial slider dots are generated from the available slides.
testimonials.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
  dot.addEventListener("click", () => showTestimonial(index));
  dotsWrap?.appendChild(dot);
});

const dots = dotsWrap?.querySelectorAll("button") || [];

function showTestimonial(index) {
  testimonials[testimonialIndex]?.classList.remove("active");
  dots[testimonialIndex]?.classList.remove("active");
  testimonialIndex = index;
  testimonials[testimonialIndex]?.classList.add("active");
  dots[testimonialIndex]?.classList.add("active");
}

showTestimonial(0);

setInterval(() => {
  if (!testimonials.length) return;
  showTestimonial((testimonialIndex + 1) % testimonials.length);
}, 5200);

const updateActiveLink = () => {
  const sections = document.querySelectorAll("main section[id]");
  let current = "";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      current = section.id;
    }
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 600);
  updateActiveLink();
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Client-side validation gives immediate feedback before any backend exists.
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = contactForm.querySelectorAll("input, textarea");
  const status = contactForm.querySelector(".form-status");
  let valid = true;

  fields.forEach((field) => {
    field.classList.remove("error");

    if (!field.checkValidity()) {
      field.classList.add("error");
      valid = false;
    }
  });

  if (!valid) {
    status.textContent = "Please complete all fields with valid information.";
    status.style.color = "#ef4444";
    return;
  }

  status.textContent = "Thank you. Your enquiry has been validated successfully.";
  status.style.color = "#16a34a";
  contactForm.reset();
});

updateActiveLink();
