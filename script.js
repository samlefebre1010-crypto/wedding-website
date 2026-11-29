// =========================================================
// Sam & Lillian wedding site
// =========================================================

// ---------- Settings: the only lines you should need to edit ----------

// Flip to true when invitations go out to show the RSVP form.
const RSVP_OPEN = false;

// The Google Apps Script web app URL (filled in during the RSVP phase).
// The /exec URL is public anyway (it's how the form reaches the script),
// but never put the Google Sheet ID here.
const APPS_SCRIPT_URL = ""; // TODO: paste the web app URL after deploying


// ---------- Mobile menu ----------
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});


// ---------- RSVP: show "coming soon" or the form ----------
document.getElementById("rsvp-coming-soon").hidden = RSVP_OPEN;
document.getElementById("rsvp-open").hidden = !RSVP_OPEN;
