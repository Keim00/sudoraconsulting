// SUDORA CONSULTING – pienet toiminnot (ei tarvitse muokata)
document.documentElement.classList.remove("no-js");

// Mobiilivalikko
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
if (header && toggle) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });
}

// Merkitse nykyinen sivu aktiiviseksi navigaatiossa
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href") === current) a.classList.add("active");
});

// Elementit ilmestyvät näkyviin rullatessa (lisää luokka "reveal")
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("visible"));
}

// Vuosiluku footeriin
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
