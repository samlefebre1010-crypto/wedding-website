// =========================================================
// Lillian & Sam wedding site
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


// ---------- Photo carousel: copy the photos so the loop is seamless ----------
const carouselTrack = document.querySelector(".carousel-track");
const carouselItems = Array.from(carouselTrack.children);

// Two extra copies (three sets in all) so even wide screens never see a gap.
// The animation in styles.css slides exactly one set's width, then repeats.
for (let i = 0; i < 2; i++) {
  carouselItems.forEach((item) => {
    const copy = item.cloneNode(true);
    copy.setAttribute("aria-hidden", "true"); // screen readers skip the copies
    if (copy.tagName === "IMG") copy.alt = "";
    carouselTrack.appendChild(copy);
  });
}

// Seconds each photo takes to slide past. Lower = faster, higher = slower.
// (Set per photo so adding photos doesn't speed the loop up.)
const SECONDS_PER_PHOTO = 10;
carouselTrack.style.setProperty("--carousel-duration", carouselItems.length * SECONDS_PER_PHOTO + "s");


// ---------- RSVP: show "coming soon" or the form ----------
document.getElementById("rsvp-coming-soon").hidden = RSVP_OPEN;
document.getElementById("rsvp-open").hidden = !RSVP_OPEN;
