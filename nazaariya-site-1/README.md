# nazaariya — multi-page site
Static HTML/CSS/JS, no build step. Deploy to Netlify (publish directory `.`); the contact form uses Netlify Forms.

## Logos
Logos load directly from each client's website (hotlinked). If one fails to load, the brand name is shown as text instead.
Before launch, download the logos you have permission to use into an `assets/` folder and point the `<img src>` at them, so they cannot break if a client redesigns their site.
Brands without a logo yet (Don't Tell Aunty, Ikat India, Noun, Anuj Gurwara) show their name as text.

## To finish
- Add `afsana.jpg` on the About page (see the comment in `about.html`).
- Replace the temporary social links (Afsana's Instagram and LinkedIn) with Nazaariya's own in `build`-free HTML: search for `__afsaanein__`.
