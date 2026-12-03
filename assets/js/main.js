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

// Esimerkkejä-alavalikko ja -kortit (aiheet tiedostossa esimerkit.js)
if (typeof ESIMERKIT !== "undefined") {
  document.querySelectorAll("[data-esimerkit-valikko]").forEach((ul) => {
    ESIMERKIT.forEach((e) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = e.sivu;
      a.textContent = e.nimi;
      li.appendChild(a);
      ul.appendChild(li);
    });
  });
  document.querySelectorAll("[data-esimerkit-kortit]").forEach((grid) => {
    ESIMERKIT.forEach((e) => {
      const card = document.createElement("a");
      card.className = "card card-link";
      card.href = e.sivu;
      const icon = document.createElement("div");
      icon.className = "icon";
      icon.textContent = e.ikoni || "📄";
      const h3 = document.createElement("h3");
      h3.textContent = e.nimi;
      const p = document.createElement("p");
      p.textContent = e.kuvaus || "";
      card.append(icon, h3, p);
      grid.appendChild(card);
    });
  });
}

// Merkitse nykyinen sivu aktiiviseksi navigaatiossa
const current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href") === current) a.classList.add("active");
});
if (current.startsWith("esimerkit")) {
  document.querySelectorAll('.nav-links > li > a[href="esimerkit.html"]').forEach((a) => a.classList.add("active"));
}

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
