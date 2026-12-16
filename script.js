/* ===== Schlüsselfix Schweiz – Konfiguration ===== */
// Hier die echte Schweizer Telefonnummer eintragen – sie wird überall auf der Seite ersetzt.
const CONFIG = {
  phoneDisplay: "+41 44 000 00 00",
  phoneTel: "+41440000000",
};

document.querySelectorAll(".js-phone").forEach((el) => (el.textContent = CONFIG.phoneDisplay));
document.querySelectorAll(".js-phone-link").forEach((el) => (el.href = `tel:${CONFIG.phoneTel}`));

// Sticky header shadow
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 60}ms`;
  io.observe(el);
});
// Fallback: reveal anything above the viewport bottom (e.g. after jumping via End key or anchors)
const revealPassed = () =>
  document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add("is-in");
      io.unobserve(el);
    }
  });
window.addEventListener("scroll", revealPassed, { passive: true });
window.addEventListener("load", revealPassed);

// FAQ: only one open at a time
const faqItems = document.querySelectorAll(".faq details");
faqItems.forEach((d) =>
  d.addEventListener("toggle", () => {
    if (d.open) faqItems.forEach((o) => o !== d && (o.open = false));
  })
);

// Booking form (frontend only – connect to backend / e-mail service)
const form = document.getElementById("booking-form");
const success = document.getElementById("booking-success");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("[required]").forEach((f) => {
    const ok = f.value.trim().length > 1;
    f.style.borderColor = ok ? "" : "var(--red)";
    if (!ok) valid = false;
  });
  if (!valid) return;
  // TODO: Anfrage an Backend senden, z. B. fetch("/api/auftrag", { method: "POST", body: new FormData(form) })
  form.style.display = "none";
  success.classList.add("is-visible");
});

document.getElementById("year").textContent = new Date().getFullYear();
