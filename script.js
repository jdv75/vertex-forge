"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navigationLinks = document.querySelectorAll(".nav-link");
  const allMenuLinks = document.querySelectorAll("#navLinks a");

  const typingTitle = document.querySelector(".typing-title");
  const revealElements = document.querySelectorAll(".reveal");
  const metricNumbers = document.querySelectorAll(".metric-number");

  const contactForm = document.getElementById("contactForm");
  const submitButton = document.getElementById("submitButton");
  const formMessage = document.getElementById("formMessage");

  const currentYear = document.getElementById("currentYear");

  /*
  ==================================================
  CURRENT YEAR
  ==================================================
  */

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /*
  ==================================================
  HEADER SCROLL EFFECT
  ==================================================
  */

  function updateHeader() {
    if (!header) {
      return;
    }

    header.classList.toggle("scrolled", window.scrollY > 40);
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();

  /*
  ==================================================
  MOBILE NAVIGATION
  ==================================================
  */

  function closeMobileMenu() {
    if (!menuToggle || !navLinks) {
      return;
    }

    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  function openMobileMenu() {
    if (!menuToggle || !navLinks) {
      return;
    }

    menuToggle.classList.add("active");
    navLinks.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.contains("active");

      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  allMenuLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      closeMobileMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navLinks || !menuToggle) {
      return;
    }

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (
      navLinks.classList.contains("active") &&
      !clickedInsideMenu &&
      !clickedMenuButton
    ) {
      closeMobileMenu();
    }
  });

  /*
  ==================================================
  TYPING EFFECT
  ==================================================
  */

  const typingPhrases = [
    "intelligent AI agents.",
    "automated workflows.",
    "24/7 customer support.",
    "systems that scale."
  ];

  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function runTypingEffect() {
    if (!typingTitle) {
      return;
    }

    const currentPhrase = typingPhrases[phraseIndex];

    if (!deleting) {
      characterIndex += 1;
      typingTitle.textContent = currentPhrase.slice(
        0,
        characterIndex
      );

      if (characterIndex === currentPhrase.length) {
        deleting = true;

        setTimeout(runTypingEffect, 1700);
        return;
      }

      setTimeout(runTypingEffect, 55);
      return;
    }

    characterIndex -= 1;
    typingTitle.textContent = currentPhrase.slice(
      0,
      characterIndex
    );

    if (characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % typingPhrases.length;

      setTimeout(runTypingEffect, 350);
      return;
    }

    setTimeout(runTypingEffect, 28);
  }

  runTypingEffect();

  /*
  ==================================================
  REVEAL ELEMENTS ON SCROLL
  ==================================================
  */

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px"
      }
    );

    revealElements.forEach((element, index) => {
      element.style.transitionDelay =
        `${Math.min(index % 4, 3) * 80}ms`;

      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("active");
    });
  }

  /*
  ==================================================
  ANIMATED METRIC COUNTERS
  ==================================================
  */

  function animateCounter(element) {
    const target = Number(element.dataset.target);

    if (!Number.isFinite(target)) {
      return;
    }

    const duration = 1400;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(
        easedProgress * target
      );

      element.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          animateCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.6
      }
    );

    metricNumbers.forEach((number) => {
      counterObserver.observe(number);
    });
  } else {
    metricNumbers.forEach(animateCounter);
  }

  /*
  ==================================================
  ACTIVE NAVIGATION LINK
  ==================================================
  */

  const pageSections = document.querySelectorAll(
    "main section[id]"
  );

  function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 180;

    let currentSectionId = "";

    pageSections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        currentSectionId = section.id;
      }
    });

    navigationLinks.forEach((link) => {
      const href = link.getAttribute("href");

      link.classList.toggle(
        "active",
        href === `#${currentSectionId}`
      );
    });
  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    {
      passive: true
    }
  );

  updateActiveNavigation();

  /*
  ==================================================
  SMOOTH INTERNAL NAVIGATION
  ==================================================
  */

  document
    .querySelectorAll('a[href^="#"]')
    .forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const targetId = anchor.getAttribute("href");

        if (!targetId || targetId === "#") {
          return;
        }

        const targetElement =
          document.querySelector(targetId);

        if (!targetElement) {
          return;
        }

        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });
    });

  /*
  ==================================================
  CONTACT FORM
  ==================================================
  */

  function showFormMessage(message, type) {
    if (!formMessage) {
      return;
    }

    formMessage.textContent = message;
    formMessage.classList.remove("success", "error");

    if (type) {
      formMessage.classList.add(type);
    }
  }

  function setFormLoading(isLoading) {
    if (!submitButton) {
      return;
    }

    submitButton.disabled = isLoading;

    const buttonText =
      submitButton.querySelector("span:first-child");

    if (!buttonText) {
      return;
    }

    buttonText.textContent = isLoading
      ? "Sending request..."
      : "Request Free Consultation";
  }

  if (contactForm) {
    contactForm.addEventListener(
      "submit",
      async (event) => {
        event.preventDefault();

        showFormMessage("", "");
        setFormLoading(true);

        try {
          const formData = new FormData(contactForm);

          const response = await fetch(
            contactForm.action,
            {
              method: contactForm.method,
              body: formData,
              headers: {
                Accept: "application/json"
              }
            }
          );

          if (!response.ok) {
            throw new Error(
              `Form submission failed: ${response.status}`
            );
          }

          showFormMessage(
            "Thank you! We received your request and will contact you within 24 hours.",
            "success"
          );

          contactForm.reset();
        } catch (error) {
          console.error(error);

          showFormMessage(
            "Something went wrong. Please verify your connection and try again.",
            "error"
          );
        } finally {
          setFormLoading(false);
        }
      }
    );
  }

  /*
  ==================================================
  SUBTLE DASHBOARD MOUSE MOVEMENT
  ==================================================
  */

  const dashboardCard =
    document.querySelector(".dashboard-card");

  const prefersReducedMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

  if (
    dashboardCard &&
    !prefersReducedMotion &&
    window.innerWidth > 900
  ) {
    dashboardCard.addEventListener(
      "mousemove",
      (event) => {
        const rectangle =
          dashboardCard.getBoundingClientRect();

        const mouseX =
          event.clientX - rectangle.left;

        const mouseY =
          event.clientY - rectangle.top;

        const centerX = rectangle.width / 2;
        const centerY = rectangle.height / 2;

        const rotateY =
          ((mouseX - centerX) / centerX) * 3;

        const rotateX =
          -((mouseY - centerY) / centerY) * 3;

        dashboardCard.style.animation = "none";

        dashboardCard.style.transform =
          `perspective(1200px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translateY(-4px)`;
      }
    );

    dashboardCard.addEventListener(
      "mouseleave",
      () => {
        dashboardCard.style.transform = "";
        dashboardCard.style.animation = "";
      }
    );
  }
});