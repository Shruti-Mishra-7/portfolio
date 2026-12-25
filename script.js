(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const header = document.querySelector(".site-header");
  const profileImage = document.querySelector(".profile-image");

  // Theme: use the saved preference when available, otherwise follow the OS.
  const getStoredTheme = () => {
    try {
      return localStorage.getItem("portfolio-theme");
    } catch {
      return null;
    }
  };

  const storeTheme = (theme) => {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // The theme still works for the current page if storage is unavailable.
    }
  };

  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
  const storedTheme = getStoredTheme();
  root.dataset.theme = storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : preferredTheme;

  const updateThemeLabel = () => {
    if (!themeToggle) return;
    const isLight = root.dataset.theme === "light";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
    themeToggle.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");
  };

  updateThemeLabel();

  themeToggle?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    storeTheme(root.dataset.theme);
    updateThemeLabel();
  });

  // Mobile navigation.
  const closeNavigation = () => {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  };

  navToggle?.addEventListener("click", () => {
    if (!navLinks) return;
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("open", !isOpen);
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });

  // Hide the broken-image icon and show the initials fallback if the portrait is absent.
  if (profileImage?.complete && profileImage.naturalWidth === 0) {
    profileImage.hidden = true;
  }
  profileImage?.addEventListener("error", () => {
    profileImage.hidden = true;
  });

  // Header state and active section navigation.
  const sections = [...document.querySelectorAll("main section[id]")];
  const navItems = [...document.querySelectorAll(".nav-links a")];

  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if ("IntersectionObserver" in window && sections.length && navItems.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navItems.forEach((item) => {
          const isActive = item.getAttribute("href") === activeId;
          item.classList.toggle("active", isActive);
          if (isActive) item.setAttribute("aria-current", "location");
          else item.removeAttribute("aria-current");
        });
      });
    }, {
      rootMargin: "-28% 0px -58% 0px",
      threshold: 0
    });

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Scroll reveal with a reduced-motion fallback.
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }
})();
