const header = document.querySelector("[data-header]");
const loader = document.querySelector("[data-loader]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navLinks = document.querySelectorAll(".site-nav a");
const parallax = document.querySelector("[data-parallax]");
const cursor = document.querySelector("[data-cursor]");
const productCards = document.querySelectorAll("[data-product]");
const modal = document.querySelector("[data-modal]");
const modalCloseButtons = document.querySelectorAll("[data-modal-close]");
const modalImage = document.querySelector("[data-modal-image]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalPrice = document.querySelector("[data-modal-price]");
const modalDescription = document.querySelector("[data-modal-description]");
const modalMaterial = document.querySelector("[data-modal-material]");
const modalFit = document.querySelector("[data-modal-fit]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const setParallax = () => {
  if (!parallax || reduceMotion) return;
  const offset = Math.min(window.scrollY * 0.14, 90);
  parallax.style.transform = `translate3d(0, ${offset}px, 0) scale(1.035)`;
};

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
};

const openModal = (card) => {
  modalTitle.textContent = card.dataset.product;
  modalPrice.textContent = card.dataset.price;
  modalImage.src = card.dataset.image;
  modalImage.alt = `${card.dataset.product}の詳細画像`;
  modalDescription.textContent = card.dataset.description;
  modalMaterial.textContent = card.dataset.material;
  modalFit.textContent = card.dataset.fit;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
};

const closeModal = () => {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};

const initGsap = () => {
  if (!window.gsap || reduceMotion) {
    document.querySelectorAll(".reveal").forEach((item) => {
      item.style.opacity = 1;
      item.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.set(".reveal", { autoAlpha: 0, y: 34 });

  gsap.to(".hero-content", {
    autoAlpha: 1,
    y: 0,
    duration: 1.15,
    ease: "power3.out",
    delay: 0.55,
  });

  gsap.utils.toArray(".section-heading, .product-card, .lookbook-header, .lookbook-panel, .story-kicker, .story-copy, .newsletter-inner").forEach((item) => {
    gsap.to(item, {
      autoAlpha: 1,
      y: 0,
      duration: 0.95,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 84%",
        once: true,
      },
    });
  });
};

const initCursor = () => {
  if (!cursor || window.matchMedia("(max-width: 760px)").matches || reduceMotion) return;

  window.addEventListener("pointermove", (event) => {
    cursor.classList.add("is-visible");
    cursor.style.transform = `translate3d(${event.clientX - 17}px, ${event.clientY - 17}px, 0)`;
  });

  document.querySelectorAll(".magnetic, .product-card").forEach((target) => {
    target.addEventListener("pointerenter", () => cursor.classList.add("is-hover"));
    target.addEventListener("pointerleave", () => cursor.classList.remove("is-hover"));
  });
};

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("is-hidden");
  }, 1250);
});

menuToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

productCards.forEach((card) => {
  card.addEventListener("click", () => openModal(card));
});

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

window.addEventListener("scroll", () => {
  setHeaderState();
  setParallax();
});

window.addEventListener("resize", setParallax);

setHeaderState();
setParallax();
initGsap();
initCursor();
