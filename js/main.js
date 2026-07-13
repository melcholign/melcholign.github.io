(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main .section, .site-footer");
  const copyButtons = document.querySelectorAll("[data-copy-email]");
  const toast = document.getElementById("toast");

  let toastTimeout;

  function closeNav() {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    siteNav.classList.remove("is-open");
  }

  function openNav() {
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close navigation menu");
    siteNav.classList.add("is-open");
  }

  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeNav();
    });
  });

  document.addEventListener("click", function (event) {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) {
      closeNav();
    }
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", href);
    });
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        navLinks.forEach(function (link) {
          const href = link.getAttribute("href");
          link.classList.toggle("is-active", href === "#" + id);
        });
      });
    },
    {
      rootMargin: "-" + getComputedStyle(document.documentElement).getPropertyValue("--header-height").trim() + " 0px -60% 0px",
      threshold: 0,
    }
  );

  sections.forEach(function (section) {
    if (section.id) {
      observer.observe(section);
    }
  });

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.hidden = true;
    }, 2500);
  }

  copyButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
      const email = button.getAttribute("data-copy-email");
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch {
        window.location.href = "mailto:" + email;
      }
    });
  });
})();
