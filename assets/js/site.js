// TracKing site: header, menu, reveal-on-scroll, pricing toggle, contact topics.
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
})();
