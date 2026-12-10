/* Shared script for every page.
   1. Mobile navigation menu
   2. Milestone cards on the About page
*/

/* ---------- Mobile navigation ---------- */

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

/* ---------- Milestone cards (About page only) ---------- */

/* Edit these three placeholders with your own milestone text. */
const milestones = [
  {
    title: "[Milestone 1 Title]",
    details: "[Add your details here]"
  },
  {
    title: "[Milestone 2 Title]",
    details: "[Add your details here]"
  },
  {
    title: "[Milestone 3 Title]",
    details: "[Add your details here]"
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
  details.textContent = milestone.details;

  button.append(title, icon);
  heading.appendChild(button);
  panel.appendChild(details);
  card.append(heading, panel);

  button.addEventListener("click", function () {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
    card.classList.toggle("is-open", !isOpen);
  });

  return card;
}

if (milestoneList) {
  milestones.forEach(function (milestone, index) {
    milestoneList.appendChild(createMilestoneCard(milestone, index));
  });
}
