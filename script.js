"use strict";

var services = [
  {
    id: "web-design",
    name: "Website Design",
    icon: "web-design",
    category: "web",
    flagship: true,
    description: "Business websites, portfolios, and landing pages designed to be responsive and fast.",
    what: "A clear web presence designed for the people who need to find and use your business.",
    includes: ["Business websites, portfolios, and landing pages", "Responsive layouts for phones and desktops", "Contact forms and basic search setup"],
    audience: "Small businesses and individuals who need a professional place to explain what they offer."
  },
  {
    id: "servers-databases",
    name: "Server Creation & Database Management",
    icon: "servers-databases",
    category: "systems",
    flagship: true,
    description: "Set up and maintain servers and databases for the systems your business depends on.",
    what: "Server and database setup with attention to security, reliable data, and ongoing care.",
    includes: ["Linux, cloud, or local server setup and hardening", "Database design, backups, and performance tuning", "Maintenance and practical handover"],
    audience: "Businesses that need a server or structured data store for their daily operations."
  },
  {
    id: "pos",
    name: "POS Systems",
    icon: "pos",
    category: "systems",
    flagship: true,
    description: "Point-of-sale systems for shops, restaurants, and small retailers.",
    what: "A point-of-sale setup to help record sales and keep track of everyday business activity.",
    includes: ["Sales, inventory, receipts, and reports", "Setup suited to the business workflow", "User training and follow-up support"],
    audience: "Shops, restaurants, and small retailers that want a more organized way to record sales and stock."
  },
  {
    id: "web-apps",
    name: "Custom Web Applications",
    icon: "web-apps",
    category: "web",
    description: "Booking tools, dashboards, internal tools, and management systems for schools, clinics, and shops, built to your needs.",
    bullets: ["Purpose-built features", "Forms, dashboards, and records", "Responsive web interface"]
  },
  {
    id: "ecommerce",
    name: "E-commerce & Online Shops",
    icon: "ecommerce",
    category: "growth",
    description: "Online shops with product catalogues, order management, and M-Pesa payment integration.",
    bullets: ["Product catalogues and carts", "Order management", "M-Pesa Daraja API integration"]
  },
  {
    id: "hosting-domains",
    name: "Hosting, Domains & Business Email",
    icon: "hosting-domains",
    category: "systems",
    description: "Help setting up the web address, hosting, security certificate, and professional email for your business.",
    bullets: ["Domain and hosting setup", "SSL certificates and DNS", "Professional business email"]
  },
  {
    id: "networking-support",
    name: "Networking & IT Support",
    icon: "networking-support",
    category: "support",
    description: "Practical help with office connectivity, equipment configuration, and everyday computer issues.",
    bullets: ["Office LAN and Wi-Fi setup", "Router, printer, and basic CCTV/network camera setup", "Computer troubleshooting"]
  },
  {
    id: "security-backup",
    name: "Cybersecurity & Data Backup",
    icon: "security-backup",
    category: "support",
    description: "Basic security checks, sensible access controls, and backup planning for business data.",
    bullets: ["Basic security checks and hardening", "Password and access policies", "Automated backups and recovery plans"]
  },
  {
    id: "data-reporting",
    name: "Data Analysis & Reporting",
    icon: "data-reporting",
    category: "growth",
    description: "Turn everyday business data into clearer spreadsheets, SQL reports, and simple dashboards.",
    bullets: ["Data cleaning and spreadsheets", "SQL reports", "Simple business dashboards"]
  },
  {
    id: "maintenance",
    name: "Website & System Maintenance",
    icon: "maintenance",
    category: "support",
    description: "Ongoing care for websites and systems, agreed as a monthly plan or specific tasks.",
    bullets: ["Updates, fixes, and backups", "Small content changes", "Basic monitoring"]
  },
  {
    id: "training",
    name: "IT Training & Digital Skills",
    icon: "training",
    category: "support",
    description: "Practical training for small teams using computers, business tools, and online services.",
    bullets: ["Computer and digital basics", "Using your POS or website", "Safe online habits"]
  },
  {
    id: "seo-presence",
    name: "SEO & Online Presence",
    icon: "seo-presence",
    category: "growth",
    description: "Help people find accurate information about your business online, without promising rankings.",
    bullets: ["Google Business Profile setup", "On-page SEO and site speed", "Basic analytics setup"]
  }
];

document.addEventListener("DOMContentLoaded", function () {
  setupMobileMenu();
  highlightActiveLink();
  setFooterYear();
  setupBackToTop();
  renderHomeServices();
  renderServiceDetails();
  setupServiceFilter();
  setupAccordion();
  setupContactForm();
});

function iconMarkup(name, className) {
  return '<span class="' + className + '"><svg aria-hidden="true"><use href="icons.svg#' + name + '"></use></svg></span>';
}

function getServiceLink(service) {
  return "services.html#service-" + service.id;
}

function renderHomeServices() {
  var flagshipRoot = document.getElementById("homeFlagshipServices");
  var additionalRoot = document.getElementById("homeAdditionalServices");
  var flagshipServices = services.filter(function (service) { return service.flagship; });
  var additionalServices = services.filter(function (service) { return !service.flagship; });

  if (flagshipRoot) {
    flagshipRoot.innerHTML = flagshipServices.map(function (service) {
      return '<article class="flagship-card">' +
        iconMarkup(service.icon, "icon-tile") +
        '<p class="eyebrow">Flagship service</p><h3>' + service.name + '</h3>' +
        '<p>' + service.description + '</p><a class="text-link" href="' + getServiceLink(service) + '">Learn about this service <span aria-hidden="true">&rarr;</span></a>' +
        '</article>';
    }).join("");
  }

  if (additionalRoot) {
    additionalRoot.innerHTML = additionalServices.map(function (service) {
      return '<a class="additional-service-link" href="' + getServiceLink(service) + '">' +
        iconMarkup(service.icon, "icon-tile icon-tile-small") +
        '<span>' + service.name + '</span><span class="service-link-arrow" aria-hidden="true">&rarr;</span></a>';
    }).join("");
  }
}

function renderServiceDetails() {
  var flagshipRoot = document.getElementById("flagshipServices");
  var additionalRoot = document.getElementById("additionalServices");
  var flagshipServices = services.filter(function (service) { return service.flagship; });
  var additionalServices = services.filter(function (service) { return !service.flagship; });

  if (flagshipRoot) {
    flagshipRoot.innerHTML = flagshipServices.map(function (service, index) {
      var includes = service.includes.map(function (item) { return "<li>" + item + "</li>"; }).join("");
      return '<article class="featured-service service-card' + (index % 2 ? " featured-service-reverse" : "") + '" id="service-' + service.id + '" data-category="' + service.category + '">' +
        '<div class="featured-service-art">' + iconMarkup(service.icon, "icon-tile icon-tile-large") + '<span class="service-index">0' + (index + 1) + '</span></div>' +
        '<div class="featured-service-copy"><p class="eyebrow">Flagship service</p><h3>' + service.name + '</h3>' +
        '<p>' + service.what + '</p><h4>What is included</h4><ul class="service-includes">' + includes + '</ul>' +
        '<p class="service-audience"><strong>Who it is for:</strong> ' + service.audience + '</p>' +
        '<a class="btn" href="contact.html?service=' + service.id + '">Request this service</a></div></article>';
    }).join("");
  }

  if (additionalRoot) {
    additionalRoot.innerHTML = additionalServices.map(function (service) {
      var bullets = service.bullets.map(function (item) { return "<li>" + item + "</li>"; }).join("");
      return '<article class="card service-card additional-service-card" id="service-' + service.id + '" data-category="' + service.category + '">' +
        iconMarkup(service.icon, "icon-tile") + '<h3>' + service.name + '</h3><p>' + service.description + '</p>' +
        '<ul class="service-includes">' + bullets + '</ul><a class="text-link" href="contact.html?service=' + service.id + '">Request this service <span aria-hidden="true">&rarr;</span></a></article>';
    }).join("");
  }

  populateServiceOptions();
}

function populateServiceOptions() {
  var select = document.getElementById("service");
  if (!select) return;

  var flagshipGroup = document.createElement("optgroup");
  flagshipGroup.label = "Flagship";
  var additionalGroup = document.createElement("optgroup");
  additionalGroup.label = "Additional";

  services.forEach(function (service) {
    var option = document.createElement("option");
    option.value = service.id;
    option.textContent = service.name;
    (service.flagship ? flagshipGroup : additionalGroup).appendChild(option);
  });

  var otherOption = document.createElement("option");
  otherOption.value = "other";
  otherOption.textContent = "Other / Not sure yet";
  select.replaceChildren(select.options[0], flagshipGroup, additionalGroup, otherOption);

  var requestedService = new URLSearchParams(window.location.search).get("service");
  var isKnownService = services.some(function (service) { return service.id === requestedService; });
  if (isKnownService || requestedService === "other") select.value = requestedService;
}

function setupMobileMenu() {
  var toggle = document.getElementById("menuToggle");
  var links = document.getElementById("navLinks");
  if (!toggle || !links) return;

  function closeMenu() {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(isOpen));
    links.classList.toggle("open", isOpen);
  });

  links.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
}

function highlightActiveLink() {
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (link) {
    if (link.getAttribute("href") === page) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function setFooterYear() {
  var currentYear = String(new Date().getFullYear());
  document.querySelectorAll(".current-year").forEach(function (element) {
    element.textContent = currentYear;
  });
}

function setupBackToTop() {
  var button = document.getElementById("backToTop");
  if (!button) return;

  function updateVisibility() {
    button.classList.toggle("is-visible", window.scrollY > 300);
  }

  updateVisibility();
  window.addEventListener("scroll", updateVisibility);
  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupServiceFilter() {
  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".service-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      buttons.forEach(function (item) {
        var isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      cards.forEach(function (card) {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });

      document.querySelectorAll(".service-section").forEach(function (section) {
        section.hidden = !section.querySelector(".service-card:not([hidden])");
      });

      var visibleCount = document.querySelectorAll(".service-card:not([hidden])").length;
      var status = document.getElementById("serviceFilterStatus");
      if (status) status.textContent = visibleCount + (visibleCount === 1 ? " service shown." : " services shown.");
    });
  });
}

function setupAccordion() {
  document.querySelectorAll(".faq-question").forEach(function (button) {
    button.addEventListener("click", function () {
      var wasOpen = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-question").forEach(function (otherButton) {
        otherButton.setAttribute("aria-expanded", "false");
        otherButton.closest(".faq-item").classList.remove("open");
      });

      if (!wasOpen) {
        button.setAttribute("aria-expanded", "true");
        button.closest(".faq-item").classList.add("open");
      }
    });
  });
}

function setupContactForm() {
  var form = document.getElementById("contactForm");
  if (!form) return;

  var fields = {
    name: {
      element: document.getElementById("name"),
      message: document.getElementById("nameError"),
      test: function (value) { return value.trim().length >= 2; },
      error: "Please enter your name (at least 2 characters)."
    },
    email: {
      element: document.getElementById("email"),
      message: document.getElementById("emailError"),
      test: function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()); },
      error: "Please enter a valid email address."
    },
    phone: {
      element: document.getElementById("phone"),
      message: document.getElementById("phoneError"),
      test: function (value) {
        if (value.trim() === "") return true;
        return /^\d{7,15}$/.test(value.replace(/[\s\-()+]/g, ""));
      },
      error: "Phone number must contain 7 to 15 digits."
    },
    service: {
      element: document.getElementById("service"),
      message: document.getElementById("serviceError"),
      test: function (value) { return value !== ""; },
      error: "Please select a service."
    },
    message: {
      element: document.getElementById("message"),
      message: document.getElementById("messageError"),
      test: function (value) { return value.trim().length >= 10; },
      error: "Please enter a message of at least 10 characters."
    }
  };
  var status = document.getElementById("formStatus");
  var counter = document.getElementById("charCount");
  var submitButton = document.getElementById("submitButton");

  function validateField(key) {
    var field = fields[key];
    var valid = field.test(field.element.value);
    field.element.classList.toggle("invalid", !valid);
    field.element.classList.toggle("valid", valid && field.element.value.trim() !== "");
    field.element.setAttribute("aria-invalid", String(!valid));
    field.message.textContent = valid ? "" : field.error;
    return valid;
  }

  function showStatus(message, kind) {
    status.textContent = message;
    status.className = "form-status " + kind;
  }

  Object.keys(fields).forEach(function (key) {
    var field = fields[key];
    field.element.addEventListener("blur", function () { validateField(key); });
    field.element.addEventListener("input", function () {
      if (field.element.classList.contains("invalid")) validateField(key);
      if (key === "message") counter.textContent = field.element.value.length + " / 500";
    });
    field.element.addEventListener("change", function () {
      if (field.element.classList.contains("invalid")) validateField(key);
    });
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    var isValid = Object.keys(fields).map(validateField).every(Boolean);
    if (!isValid) {
      status.textContent = "";
      status.className = "form-status";
      var firstInvalid = form.querySelector(".invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var formData = new FormData(form);
    var formspreeUrl = form.getAttribute("action");
    if (formspreeUrl.indexOf("YOUR_FORM_ID") !== -1) {
      var selectedService = fields.service.element.options[fields.service.element.selectedIndex].text;
      var subject = "Website enquiry from " + fields.name.element.value.trim();
      var body = [
        "Name: " + fields.name.element.value.trim(),
        "Email: " + fields.email.element.value.trim(),
        "Phone: " + (fields.phone.element.value.trim() || "Not provided"),
        "Service: " + selectedService,
        "",
        fields.message.element.value.trim()
      ].join("\n");
      showStatus("Your email app will open with the enquiry details. Please review and send the message.", "status-info");
      window.location.href = "mailto:johnnjenga9097@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    status.textContent = "";
    status.className = "form-status";

    try {
      var response = await fetch(formspreeUrl, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        showStatus("We couldn't send your enquiry right now. Please try again or contact us by email or WhatsApp.", "status-error");
        return;
      }

      showStatus("Thank you. Your enquiry has been sent.", "status-success");
      form.reset();
      Object.keys(fields).forEach(function (key) {
        fields[key].element.classList.remove("valid", "invalid");
        fields[key].element.removeAttribute("aria-invalid");
      });
      counter.textContent = "0 / 500";
    } catch (error) {
      showStatus("A connection problem prevented your enquiry from sending. Please try again or contact us by email or WhatsApp.", "status-error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send enquiry";
    }
  });
}
