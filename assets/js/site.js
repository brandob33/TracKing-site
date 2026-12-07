// TracKing site: header, menu, reveal-on-scroll, pricing toggle, demo clocks, contact topics.
(function () {
  var header = document.querySelector(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  // Reveal sections as they scroll in
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Pricing: yearly / monthly
  var billingButtons = document.querySelectorAll("[data-billing]");
  billingButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-billing");
      billingButtons.forEach(function (b) { b.classList.toggle("on", b === btn); });
      ["price", "per", "note"].forEach(function (kind) {
        document.querySelectorAll("[data-" + kind + "-yearly]").forEach(function (el) { el.hidden = mode !== "yearly"; });
        document.querySelectorAll("[data-" + kind + "-monthly]").forEach(function (el) { el.hidden = mode !== "monthly"; });
      });
    });
  });

  // Contact links that pick a topic
  document.querySelectorAll("[data-topic]").forEach(function (a) {
    a.addEventListener("click", function () {
      var select = document.getElementById("c-topic");
      if (select) select.value = a.getAttribute("data-topic");
    });
  });

  // Hero phone: running clocks and a rest countdown
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  var fmtRun = function (s) {
    var m = Math.floor(s / 60), r = s - m * 60;
    var whole = Math.floor(r), tenth = Math.floor((r - whole) * 10);
    var secs = m > 0 ? (whole < 10 ? "0" : "") + whole : String(whole);
    return (m > 0 ? m + ":" : "") + secs + "<small>." + tenth + "</small>";
  };
  var fmtRest = function (s) { var m = Math.floor(s / 60), r = s % 60; return m + ":" + (r < 10 ? "0" : "") + r; };
  var runners = Array.prototype.map.call(document.querySelectorAll("[data-run]"), function (el) {
    return { el: el, start: parseFloat(el.getAttribute("data-run")) };
  });
  var rest = document.querySelector("[data-rest]");
  var restBar = document.querySelector(".restbar i");
  var restTotal = 180, restLeft = rest ? parseInt(rest.getAttribute("data-rest"), 10) : 0;
  var t0 = performance.now();
  setInterval(function () {
    var dt = (performance.now() - t0) / 1000;
    runners.forEach(function (r) {
      var s = r.start + (dt % 25); // loop so the demo never runs away
      r.el.innerHTML = fmtRun(s);
    });
  }, 100);
  if (rest) {
    setInterval(function () {
      restLeft = restLeft <= 0 ? restTotal : restLeft - 1;
      rest.textContent = fmtRest(restLeft);
      if (restBar) restBar.style.width = (restLeft / restTotal * 100) + "%";
    }, 1000);
    if (restBar) restBar.style.width = (restLeft / restTotal * 100) + "%";
  }
})();
