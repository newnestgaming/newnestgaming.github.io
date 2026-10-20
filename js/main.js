/* New Nest — site interactions */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header scroll state ---------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  let menuOpen = false;

  function setMenu(open) {
    menuOpen = open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) requestAnimationFrame(() => menu.classList.add("is-open"));
    else menu.classList.remove("is-open");
  }

  toggle.addEventListener("click", () => setMenu(!menuOpen));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------- scrollspy ---------- */
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const id = "#" + en.target.id;
          navLinks.forEach((l) =>
            l.classList.toggle("is-active", l.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    ".section-head, .project, .experiments, .about-copy, .contact-lede, .contact-box, .contact-alt"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- placeholder links do nothing, on purpose ---------- */
  document.querySelectorAll("a.is-placeholder").forEach((a) => {
    a.addEventListener("click", (e) => e.preventDefault());
  });

  /* ---------- footer easter egg: click the nest, get a damage number ---------- */
  const nest = document.getElementById("nestEgg");
  if (nest) {
    const hits = [1, 3, 5, 7, 9, 12, 19, 24];
    let i = 0;
    nest.addEventListener("click", () => {
      if (reduceMotion) return;
      const n = hits[i++ % hits.length];
      const el = document.createElement("span");
      el.className = "dmg-float";
      el.textContent = String(n);
      const r = nest.getBoundingClientRect();
      el.style.left = r.left + r.width / 2 + (Math.random() * 40 - 20) + "px";
      el.style.top = r.top - 10 + "px";
      document.body.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    });
  }

  /* ---------- year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
