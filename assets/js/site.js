// TracKing site: header, menu, reveal-on-scroll, pricing toggle, contact topics, demo video.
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

  // Contact links that pick a topic, on the page or in the address (/contact/?topic=...)
  var pickTopic = function (topic) {
    var select = document.getElementById("c-topic");
    if (!select || !topic) return;
    Array.prototype.forEach.call(select.options, function (o) { if (o.text === topic) select.value = topic; });
  };
  pickTopic(new URLSearchParams(window.location.search).get("topic"));
  document.querySelectorAll("[data-topic]").forEach(function (a) {
    a.addEventListener("click", function () { pickTopic(a.getAttribute("data-topic")); });
  });

  // Demo video: plays while it's on screen, unless the visitor prefers less motion
  var demo = document.querySelector("[data-demo]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (demo && !reduce && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { var p = demo.play(); if (p) p.catch(function () {}); }
      else demo.pause();
    }, { threshold: 0.4 }).observe(demo);
  }
})();
