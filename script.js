/* ==========================================================
   Nexus Business Solutions - Shared JavaScript
   Features: mobile menu, active link, footer year, back-to-top,
   animated counters, services filter, FAQ accordion,
   contact form validation.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  highlightActiveLink();
  setFooterYear();
  setupBackToTop();
  setupCounters();
  setupServiceFilter();
  setupAccordion();
  setupContactForm();
});

/* ---------- Mobile navigation toggle ---------- */
function setupMobileMenu() {
  var toggle = document.getElementById("menuToggle");
  var links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  toggle.addEventListener("click", function () {
    var isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
  });
}

/* ---------- Highlight the current page in the nav ---------- */
function highlightActiveLink() {
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    if (link.getAttribute("href") === page) link.classList.add("active");
  });
}

/* ---------- Footer year ---------- */
function setFooterYear() {
  var el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- Back to top button ---------- */
function setupBackToTop() {
  var btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", function () {
    btn.style.display = window.scrollY > 300 ? "block" : "none";
  });
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Animated number counters (home page) ---------- */
function setupCounters() {
  var counters = document.querySelectorAll(".stat-number");
  if (!counters.length) return;

  function run(el) {
    var target = parseInt(el.dataset.target, 10);
    var suffix = el.dataset.suffix || "";
    var current = 0;
    var step = Math.max(1, Math.ceil(target / 60));
    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + suffix;
    }, 25);
  }

  var observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        run(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (c) { observer.observe(c); });
}

/* ---------- Services category filter ---------- */
function setupServiceFilter() {
  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".service-card");
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var filter = btn.dataset.filter;
      cards.forEach(function (card) {
        var show = filter === "all" || card.dataset.category === filter;
        card.style.display = show ? "block" : "none";
      });
    });
  });
}

/* ---------- FAQ accordion ---------- */
function setupAccordion() {
  document.querySelectorAll(".faq-question").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (i) {
        i.classList.remove("open");
      });
      if (!wasOpen) item.classList.add("open");
    });
  });
}

/* ---------- Contact form validation ---------- */
function setupContactForm() {
  var form = document.getElementById("contactForm");
  if (!form) return;

  var fields = {
    name: {
      el: document.getElementById("name"),
      test: function (v) { return v.trim().length >= 2; },
      msg: "Please enter your full name (at least 2 characters)."
    },
    email: {
      el: document.getElementById("email"),
      test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
      msg: "Please enter a valid email address."
    },
    phone: {
      el: document.getElementById("phone"),
      // optional: empty is fine, otherwise 7-15 digits (allows + - spaces)
      test: function (v) {
        if (v.trim() === "") return true;
        var digits = v.replace(/[\s\-()+]/g, "");
        return /^\d{7,15}$/.test(digits);
      },
      msg: "Phone number must contain 7 to 15 digits."
    },
    service: {
      el: document.getElementById("service"),
      test: function (v) { return v !== ""; },
      msg: "Please select a service."
    },
    message: {
      el: document.getElementById("message"),
      test: function (v) { return v.trim().length >= 10; },
      msg: "Message must be at least 10 characters long."
    }
  };

  function validate(key) {
    var f = fields[key];
    var ok = f.test(f.el.value);
    var err = document.getElementById(key + "Error");
    f.el.classList.toggle("invalid", !ok);
    f.el.classList.toggle("valid", ok && f.el.value.trim() !== "");
    err.textContent = ok ? "" : f.msg;
    return ok;
  }

  Object.keys(fields).forEach(function (key) {
    fields[key].el.addEventListener("blur", function () { validate(key); });
    fields[key].el.addEventListener("input", function () {
      if (fields[key].el.classList.contains("invalid")) validate(key);
    });
  });

  // Live character counter for the message box
  var msgBox = fields.message.el;
  var counter = document.getElementById("charCount");
  msgBox.addEventListener("input", function () {
    counter.textContent = msgBox.value.length + " / 500";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var allOk = true;
    Object.keys(fields).forEach(function (key) {
      if (!validate(key)) allOk = false;
    });

    var success = document.getElementById("successBox");
    if (allOk) {
      var name = fields.name.el.value.trim().split(" ")[0];
      success.textContent = "Thank you, " + name + "! Your message has been received. " +
        "A Nexus consultant will contact you within one business day.";
      success.style.display = "block";
      form.reset();
      counter.textContent = "0 / 500";
      Object.keys(fields).forEach(function (key) {
        fields[key].el.classList.remove("valid", "invalid");
      });
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      success.style.display = "none";
      var firstBad = form.querySelector(".invalid");
      if (firstBad) firstBad.focus();
    }
  });
}
