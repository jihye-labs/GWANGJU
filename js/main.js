(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- scroll progress bar ---------- */
  var progress = document.querySelector(".progress");
  function updateProgress() {
    var h = document.documentElement;
    var scrollTop = h.scrollTop || document.body.scrollTop;
    var scrollHeight = (h.scrollHeight || document.body.scrollHeight) - h.clientHeight;
    var pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (progress) progress.style.width = pct + "%";
  }
  document.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* ---------- nav color swap over dark hero vs light sections ---------- */
  var nav = document.querySelector(".nav");
  var lightSections = document.querySelectorAll("[data-nav-light]");
  function updateNav() {
    if (!nav) return;
    var triggerY = 40;
    var onLight = false;
    lightSections.forEach(function (sec) {
      var r = sec.getBoundingClientRect();
      if (r.top <= triggerY && r.bottom >= triggerY) onLight = true;
    });
    nav.classList.toggle("is-on-light", onLight);
  }
  document.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- count-up numbers ---------- */
  var counters = document.querySelectorAll("[data-count-to]");
  function animateCount(el) {
    var to = parseFloat(el.getAttribute("data-count-to"));
    var decimals = el.getAttribute("data-decimals") ? parseInt(el.getAttribute("data-decimals"), 10) : 0;
    var duration = 1400;
    var start = null;

    if (reduceMotion) {
      el.textContent = to.toFixed(decimals).toLocaleString("ko-KR");
      return;
    }

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function step(ts) {
      if (!start) start = ts;
      var progressT = Math.min((ts - start) / duration, 1);
      var eased = easeOutCubic(progressT);
      var val = to * eased;
      el.textContent = val.toLocaleString("ko-KR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });
      if (progressT < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    var cIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { cIo.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ---------- current year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
