# Wedding Website: Sam & Lillian

## What this is
A wedding website for Sam LeFebre and Lillian Jordan. The wedding is in **September 2027**. It's a single-page static site (plain HTML/CSS/JS, no framework, no build step) hosted on **GitHub Pages** with a custom domain. RSVPs go to a **Google Sheet** through a **Google Apps Script** web app.

I'm a BI analyst (SQL, Python, Tableau, dbt), so I'm comfortable with code but I'm not a front-end developer. Explain front-end and deployment steps when they come up, and keep the code simple enough that I can maintain it myself.

## Architecture
- **Site:** one `index.html` plus `styles.css` and `script.js` (inline is fine if it stays manageable). It has to work by opening the file locally and on GitHub Pages.
- **Hosting:** GitHub Pages from a public repo. Netlify or Cloudflare Pages are the fallback if we want the repo private.
- **Domain:** custom domain (~$12/yr through Cloudflare or Porkbun, e.g. samandlillian.com) pointed at Pages with HTTPS on. Needs a `CNAME` file in the repo root.
- **RSVP backend:** HTML form → Apps Script web app (`doGet`/`doPost`) → Google Sheet.
- **Registry:** outbound links only (Zola, Amazon, etc.). Don't build a registry.
- **Photos:** compressed to WebP, ~300KB each, stored in `/images`. Lazy-load anything below the fold.

## Site sections, in order
1. Hero: names, date, location, photo
2. Our story + photo gallery
3. Event details / schedule
4. Travel & accommodations
5. Registry links
6. RSVP (hidden or showing "coming soon" until invitations go out, so use a config flag)
7. FAQ

Mobile-first. Most guests will open it on a phone.

## Google Sheet structure
**Guests** tab (master list that we fill in by hand):
Household ID | Guest name(s) | Seats allowed | Address/email (optional) | Invite sent (Y/N)

**Responses** tab (Apps Script appends one row per submission):
Timestamp | Household ID | Name | Attending (Y/N) | Headcount | Meal choice | Dietary notes | Song request | Email | Message

**Dashboard** tab (formulas only, no script):
attending / declined / no-response counts, total headcount vs. invited, meal-choice totals for the caterer, and a "chase list" of households that haven't responded.

## RSVP flow
1. Guest types their name and the site calls Apps Script (GET) to look up their household in Guests.
2. The form pre-fills the household and caps headcount at Seats allowed.
3. Guest submits (POST). Apps Script appends to Responses and the site shows a confirmation.
- The name lookup keeps strangers out and stops people adding extra guests. Use forgiving matching: case-insensitive, trimmed, partial last-name match is fine.
- Add a hidden honeypot field to block bots. Apps Script drops any submission where it's filled.
- Validate headcount on the server too, not only in the browser.

## Apps Script gotchas (important)
- Deploy as a **Web app**, execute as me, access set to **"Anyone"**.
- POST with `Content-Type: text/plain` (stringified JSON) to avoid a CORS preflight. Apps Script doesn't handle OPTIONS.
- When the script changes, redeploy as a **new version of the existing deployment** (Manage deployments → Edit → New version). A *new deployment* gets a new URL and breaks the live form.
- Keep the web app URL in one constant at the top of `script.js`.
- Keep the Apps Script source in the repo at `/apps-script/Code.gs` so it's version-controlled, even though it's pasted into the Apps Script editor by hand.

## Timeline
- **Now → Jan 2027:** info site live (story, photos, date, venue, travel, registry). RSVP off.
- **When invitations go out:** turn on RSVP.
- **~4–6 weeks before the wedding:** RSVP deadline, reminders sent from the chase list, final counts to the caterer.

## Still undecided (use clearly marked placeholders such as `TODO:`)
- Final venue / location details
- Which registry
- Meal options on the form
- RSVP deadline date

## Setup checklist
- [ ] GitHub account + repo
- [ ] Buy domain
- [ ] Create Google Sheet (Guests / Responses / Dashboard)
- [ ] Write + deploy Apps Script web app
- [ ] Gather + compress photos
- [ ] Build site; preview locally
- [ ] Turn on GitHub Pages, connect domain, HTTPS on
- [ ] Test an RSVP end to end (desktop + phone)
- [ ] Load full guest list

## Working preferences
- No frameworks, bundlers, or npm dependencies unless there's a strong reason. Ask before adding one.
- Never commit real guest data, the sheet ID, or anything private. The repo is public.
- Tell me the exact manual steps (Google Sheets, Apps Script, DNS, GitHub settings) when a task needs them.
- Start with the static info site. Do the RSVP backend after that.
