# Nazariya by Afsana Khatoon: multi-page site
Static HTML/CSS/JS. No build step. Deploy to Netlify (publish directory `.`). The contact form uses Netlify Forms.

## Logo tiles
Every brand sits on a tile. `data-tone` sets the tile colour:
- `light`: white tile, for dark or coloured logos
- `dark`: near-black tile, for white or cream logos (Green Park, Soul Vacation)
- `photo`: round avatar on a neutral tile (Noun, Anuj Gurwara, Dr Arkaprabha Chakraborty)

If a logo is invisible, change its tile's `data-tone` between `light` and `dark` in `work.html`, `index.html` and `collaborations.html`. If an image fails to load, the brand name shows as a bold wordmark on the same tile.

Logos are hotlinked. Before launch, save them into an `assets/` folder and point each `<img src>` there. This matters most for the Instagram profile images: Instagram links expire within days.

## To finish
- `afsana.jpg` and `dipnita.jpg` were taken from the Shrabansri proposal. Replace them with higher-resolution originals when you have them (Afsana's is small).
- Replace the temporary social links (Afsana's Instagram and LinkedIn) with the agency's own. Search for `__afsaanein__`.
- The domain in canonicals, sitemap, robots and structured data is `nazaariya.com`. If you move to `nazariya.com`, find and replace it everywhere.

## Motion
Scroll reveals, count-up numbers, gold shimmer on figures, and shine sweeps on buttons, logo tiles and photos. All are turned off for visitors who prefer reduced motion. Styles are at the end of `styles.css`.
