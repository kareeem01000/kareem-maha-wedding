# Kareem & Maha wedding invitation (13 March 2027)

Static site, no build step. Files: `index.html`, `style.css`, `app.js`, `features.js`, `qrcode.js` (MIT, qrcode-generator).

## Deploy (GitHub Pages)
Repo Settings > Pages > Deploy from branch > `main` / root. The site is then at `https://<user>.github.io/<repo>/`.

## What phase 1 has
Wax-seal envelope, countdown, personal guest links and QR codes, RSVP (saved on the device and sent by WhatsApp once a number is set), add-to-calendar, time-of-day atmosphere, snow, an Egyptian-humor zone, mini games, certificates, and an admin panel.

## Known limits (no backend yet)
- RSVPs, wishes, guestbook and time capsule are stored per device (localStorage), not shared. A shared backend (Supabase or Firebase) is the next phase and needs an account and keys from the owner.
- The admin passcode is a convenience lock in the browser, not real security. Admin edits are saved on that device; export them to `config.json` in this repo to publish them to every guest.
- Wedding time, address, map coordinates and RSVP phone are empty on purpose until supplied. Letters and story texts are marked placeholders.
- No personal photos, voice recordings or music are included (not supplied, and the owner declined photos and voice for this site). Those concepts are listed as not built.
- No 3D, AR or video experiences yet.

See `FEATURES.md` for the status of all 100 concepts.
