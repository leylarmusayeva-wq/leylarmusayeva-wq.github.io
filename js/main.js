/* Shared script for every page.
1. Mobile navigation menu
2. Milestone cards on the About page
3. Once-only scroll reveal animations (IntersectionObserver)
4. Lightbox modal for project, milestone, and personal stack images
5. Interactive 5-photo overlapping instant-print stack (About page)
6. Smooth anchor scrolling
*/

/* ---------- 1. Mobile navigation ---------- */

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

function setMenuOpen(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);
  menuButton.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

if (menuButton && siteNav) {
  menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  /* Escape closes the menu and returns focus to the button. */
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  /* Choosing a page closes the dropdown. */
  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });
}

/* ---------- 2. Milestone cards (About page only) ---------- */

const milestones = [
  {
    title: "Highest State Exam Score in My School",
    details: "Based on the state exam results, I achieved 657 points, which was the highest score in my school for my graduation year."
  },
  {
    title: "State-Funded Admission to ADA University",
    details: "I was admitted to ADA University on a state-funded basis.",
    image: "images/milestone-2.PNG",
    imageAlt: "State-funded admission confirmation for ADA University"
  },
  {
    title: "4.0 GPA & Lotfi Zadeh List of Honor",
    details: "I earned a 4.0 GPA in the Spring 2026 semester and received the Lotfi Zadeh List of Honor certificate.",
    image: "images/milestone-3.jpeg",
    imageAlt: "Lotfi Zadeh List of Honor certificate for Spring 2026 4.0 GPA"
  }
];

const milestoneList = document.querySelector("#milestone-list");

/* A button handles both click and keyboard (Enter and Space). */
function createMilestoneCard(milestone, index) {
  const number = index + 1;
  const card = document.createElement("article");
  card.className = "milestone-card";

  const heading = document.createElement("h3");
  const button = document.createElement("button");
  const title = document.createElement("span");
  const icon = document.createElement("span");
  const panel = document.createElement("div");
  const panelInner = document.createElement("div");
  const details = document.createElement("p");

  const buttonId = "milestone-button-" + number;
  const panelId = "milestone-panel-" + number;

  button.type = "button";
  button.className = "milestone-toggle";
  button.id = buttonId;
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", panelId);

  title.textContent = milestone.title;
  icon.className = "milestone-icon";
  icon.setAttribute("aria-hidden", "true");

  panel.className = "milestone-details";
  panel.id = panelId;
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-labelledby", buttonId);
  panel.hidden = true;
  panel.style.maxHeight = "0px";

  panelInner.className = "milestone-details-inner";
  details.textContent = milestone.details;
  panelInner.appendChild(details);

  let photo = null;
  if (milestone.image) {
    photo = document.createElement("img");
    photo.className = "milestone-image";
    photo.src = milestone.image;
    photo.alt = milestone.imageAlt || milestone.title;
    photo.loading = "lazy";
    panelInner.appendChild(photo);
  }

  button.append(title, icon);
  heading.appendChild(button);
  panel.appendChild(panelInner);
  card.append(heading, panel);

  let transitionTimer = null;

  button.addEventListener("click", function () {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (transitionTimer) {
      window.clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    if (!isOpen) {
      button.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      card.classList.add("is-open");

      if (prefersReducedMotion) {
        panel.style.maxHeight = "none";
        return;
      }

      panel.style.maxHeight = "0px";
      /* Force reflow so the height transition begins cleanly from 0px */
      void panel.offsetHeight;
      panel.style.maxHeight = panel.scrollHeight + "px";

      if (photo && !photo.complete) {
        photo.addEventListener(
          "load",
          function () {
            if (card.classList.contains("is-open") && panel.style.maxHeight !== "none") {
              panel.style.maxHeight = panel.scrollHeight + "px";
            }
          },
          { once: true }
        );
      }

      transitionTimer = window.setTimeout(function () {
        if (card.classList.contains("is-open")) {
          panel.style.maxHeight = "none";
        }
      }, 450);
    } else {
      button.setAttribute("aria-expanded", "false");
      card.classList.remove("is-open");

      if (prefersReducedMotion) {
        panel.style.maxHeight = "0px";
        panel.hidden = true;
        return;
      }

      panel.style.maxHeight = panel.scrollHeight + "px";
      /* Force reflow so closing transitions smoothly from current rendered height */
      void panel.offsetHeight;
      panel.style.maxHeight = "0px";

      transitionTimer = window.setTimeout(function () {
        if (!card.classList.contains("is-open")) {
          panel.hidden = true;
        }
      }, 450);
    }
  });

  return card;
}

if (milestoneList) {
  milestones.forEach(function (milestone, index) {
    milestoneList.appendChild(createMilestoneCard(milestone, index));
  });
}

/* ---------- 3. Scroll reveal (IntersectionObserver, runs once) ---------- */

function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  document.documentElement.classList.add("has-reveal");

  const revealTargets = [];

  function registerTarget(element, delayMs) {
    if (!element || element.classList.contains("reveal-item")) {
      return;
    }
    element.classList.add("reveal-item");
    if (delayMs > 0) {
      element.style.setProperty("--reveal-delay", delayMs + "ms");
    }
    revealTargets.push({ element: element, delay: delayMs });
  }

  /* Page headings outside the homepage hero */
  document.querySelectorAll(".page > h1").forEach(function (heading) {
    registerTarget(heading, 0);
  });

  /* Content sections (About & Projects intro) and inner elements */
  document.querySelectorAll(".content-section").forEach(function (section) {
    registerTarget(section, 0);

    const heading = section.querySelector("h2");
    if (heading) {
      registerTarget(heading, 70);
    }

    section.querySelectorAll(":scope > p").forEach(function (paragraph, idx) {
      registerTarget(paragraph, 110 + idx * 70);
    });
  });

  /* Staggered skill badges on About page */
  document.querySelectorAll(".skill-badge").forEach(function (badge, idx) {
    registerTarget(badge, 80 + idx * 65);
  });

  /* Staggered milestone cards on About page */
  document.querySelectorAll(".milestone-card").forEach(function (card, idx) {
    registerTarget(card, 90 + idx * 95);
  });

  /* Personal photo stack on About page */
  const polaroidStack = document.querySelector(".polaroid-stack");
  if (polaroidStack) {
    registerTarget(polaroidStack, 180);
  }

  /* Staggered project cards and inner elements on Projects page */
  document.querySelectorAll(".project-card").forEach(function (card, idx) {
    registerTarget(card, idx * 100);

    const media = card.querySelector(".project-card-media");
    const title = card.querySelector(".project-card-body h2");
    if (media) {
      registerTarget(media, 70);
    }
    if (title) {
      registerTarget(title, 100);
    }
    card.querySelectorAll(".project-card-body p").forEach(function (paragraph, pIdx) {
      registerTarget(paragraph, 140 + pIdx * 70);
    });
  });

  /* Subtle footer reveal */
  const footerInner = document.querySelector(".footer-inner");
  if (footerInner) {
    registerTarget(footerInner, 0);
  }

  const observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }

        const target = entry.target;
        target.classList.add("is-visible");
        obs.unobserve(target);

        /* Clear reveal transition delay once complete so hover transitions respond immediately */
        const delayValue = parseInt(target.style.getPropertyValue("--reveal-delay"), 10) || 0;
        window.setTimeout(function () {
          target.style.removeProperty("--reveal-delay");
        }, delayValue + 850);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealTargets.forEach(function (item) {
    observer.observe(item.element);
  });
}

initScrollReveal();

/* ---------- 4. Image lightbox modal (Projects, Milestones & Photo Stack) ---------- */

let openLightboxModal = null;

function initImageLightbox() {
  const directTriggers = document.querySelectorAll(".project-card-media, .milestone-image");
  const polaroidCards = document.querySelectorAll(".polaroid-card");
  if (!directTriggers.length && !polaroidCards.length) {
    return;
  }

  const backdrop = document.createElement("div");
  backdrop.className = "lightbox-backdrop";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-label", "Image preview");
  backdrop.hidden = true;

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "lightbox-close";
  closeButton.setAttribute("aria-label", "Close image preview");
  closeButton.textContent = "×";

  const dialog = document.createElement("div");
  dialog.className = "lightbox-dialog";

  const lightboxImage = document.createElement("img");
  lightboxImage.className = "lightbox-image";
  lightboxImage.alt = "";

  const lightboxCaption = document.createElement("p");
  lightboxCaption.className = "lightbox-caption";

  dialog.append(lightboxImage, lightboxCaption);
  backdrop.append(closeButton, dialog);
  document.body.appendChild(backdrop);

  let lastTrigger = null;
  let closeTimer = null;

  openLightboxModal = function (img, triggerEl) {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    lastTrigger = triggerEl;
    lightboxImage.src = img.currentSrc || img.src;
    lightboxImage.alt = img.alt || "Enlarged preview";
    lightboxCaption.textContent = img.alt || "";
    lightboxCaption.hidden = !img.alt;

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";

    /* Force frame before adding .is-open so opacity/scale transition runs smoothly */
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        backdrop.classList.add("is-open");
        closeButton.focus();
      });
    });
  };

  function closeLightbox() {
    if (!backdrop.classList.contains("is-open")) {
      return;
    }

    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hideDelay = prefersReducedMotion ? 0 : 360;

    closeTimer = window.setTimeout(function () {
      backdrop.hidden = true;
      lightboxImage.removeAttribute("src");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }, hideDelay);
  }

  directTriggers.forEach(function (trigger) {
    const img = trigger.tagName === "IMG" ? trigger : trigger.querySelector("img");
    if (!img) {
      return;
    }

    trigger.setAttribute("tabindex", "0");
    trigger.setAttribute("role", "button");
    trigger.setAttribute(
      "aria-label",
      img.alt ? "Enlarge image: " + img.alt : "Enlarge image"
    );

    trigger.addEventListener("click", function () {
      openLightboxModal(img, trigger);
    });

    trigger.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightboxModal(img, trigger);
      }
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  backdrop.addEventListener("click", function (event) {
    if (event.target === backdrop) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

initImageLightbox();

/* ---------- 5. Interactive 5-photo overlapping instant-print stack ---------- */

function initPolaroidStack() {
  const stack = document.querySelector(".polaroid-stack");
  if (!stack) {
    return;
  }

  const cards = Array.from(stack.querySelectorAll(".polaroid-card"));
  if (!cards.length) {
    return;
  }

  function updateAriaLabels() {
    cards.forEach(function (card) {
      const img = card.querySelector("img");
      const description = img && img.alt ? img.alt : "Photo";
      const isFront = card.classList.contains("is-active");
      card.setAttribute("aria-pressed", String(isFront));
      card.setAttribute(
        "aria-label",
        isFront
          ? "Enlarge photo: " + description
          : "Bring photo to front: " + description
      );
    });
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      const img = card.querySelector("img");
      if (card.classList.contains("is-active")) {
        if (img && typeof openLightboxModal === "function") {
          openLightboxModal(img, card);
        }
        return;
      }

      cards.forEach(function (item) {
        item.classList.remove("is-active");
      });
      card.classList.add("is-active");
      updateAriaLabels();
    });
  });

  updateAriaLabels();
}

initPolaroidStack();

/* ---------- 6. Smooth scrolling for anchor links ---------- */

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (event) {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") {
      return;
    }

    const targetElement = document.querySelector(targetId);
    if (!targetElement) {
      return;
    }

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targetElement.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });

    if (!targetElement.hasAttribute("tabindex")) {
      targetElement.setAttribute("tabindex", "-1");
    }
    targetElement.focus({ preventScroll: true });
  });
});