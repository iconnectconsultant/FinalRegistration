// script.js — Premium v2
(function () {
  const cfg = window.ICONNECT_CONFIG || {};
  const formUrl = cfg.DEMO_FORM_URL;

  // CTAs
  document.querySelectorAll("[data-demo-cta]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!formUrl || formUrl.includes("PASTE_YOUR_GOOGLE_FORM_LINK_HERE")) {
        alert("Please paste your Google Form link in config.js (DEMO_FORM_URL).");
        return;
      }
      window.open(formUrl, "_blank", "noopener,noreferrer");
    });
  });

  // Downloads
  const syllabus = document.querySelector("[data-syllabus]");
  const cert = document.querySelector("[data-demo-cert]");
  if (syllabus && cfg.SYLLABUS_PDF_URL) syllabus.setAttribute("href", cfg.SYLLABUS_PDF_URL);
  if (cert && cfg.DEMO_CERT_PDF_URL) cert.setAttribute("href", cfg.DEMO_CERT_PDF_URL);

  // Scroll reveal
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("is-visible");
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // 3D tilt (desktop only)
  const canTilt = window.matchMedia("(min-width: 880px)").matches &&
                  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canTilt) {
    document.querySelectorAll("[data-tilt]").forEach(card => {
      card.addEventListener("mousemove", (ev) => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width;
        const y = (ev.clientY - r.top) / r.height;
        const rx = (y - 0.5) * -6;
        const ry = (x - 0.5) * 8;
        card.style.transform = `translateY(-2px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  // Luxury modal for certificate preview
  const modal = document.querySelector("[data-modal]");
  const modalImg = document.querySelector("[data-modal-img]");
  const openBtn = document.querySelector("[data-open-cert]");
  const closeBtn = document.querySelector("[data-close-modal]");
  const backdrop = document.querySelector("[data-modal-backdrop]");

  function openModal(){
    if (!modal || !modalImg) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn && closeBtn.focus();
  }
  function closeModal(){
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openBtn && openBtn.focus();
  }

  if (modal && modalImg && cfg.DEMO_CERT_PDF_URL) {
    modalImg.src = cfg.DEMO_CERT_PDF_URL;
  }

  openBtn && openBtn.addEventListener("click", openModal);
  closeBtn && closeBtn.addEventListener("click", closeModal);
  backdrop && backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) closeModal();
  });

  // Safety guard
  document.documentElement.style.overflowX = "hidden";
  document.body.style.overflowX = "hidden";
})();
