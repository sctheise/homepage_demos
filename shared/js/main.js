// Shared behavior for all demo homepages.

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  // Close the menu after tapping a link
  nav.addEventListener("click", (e) => {
    if (e.target.matches("a")) nav.classList.remove("is-open");
  });
}

// Smooth scroll for same-page anchors
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Contact form stub — demos don't send anything anywhere.
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.innerHTML =
      '<p><strong>Thanks! We’ll get back to you within one business day.</strong></p>' +
      '<p class="form-note">(Demo only — no message was actually sent.)</p>';
  });
}
