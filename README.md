# Signature & Stone website

Website for Signature & Stone: construction management, property management, land acquisition and sales. Based in Abuja, coming soon to Lagos and Dubai.

It's a plain static site with no build step, ready for GitHub Pages.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page: all sections and text |
| `css/style.css` | Colours, fonts and base layout |
| `css/v3.css` | The "Monogram" design layered on top: hero, service tabs, property carousel, timeline and booking steps |
| `js/main.js` | Contact details, listings, filters and the inspection booking form |
| `images/` | Logo, monogram and favicon (add property and founder photos here) |
| `fonts/` | Self-hosted fonts (Cormorant Garamond, Jost, Great Vibes; SIL Open Font License) |

## Updating content

**Contact details** are at the top of `js/main.js` in `CONFIG` (WhatsApp, Instagram, email, office address).

**Listings** are in `LISTINGS`, just below. For each property:
- `type`: `sale`, `rent`, `land` or `shortlet`
- `price`: naira as a plain number, e.g. `85000000`. Add `per: "year"` for rentals.
- `photo`: e.g. `"images/properties/lokogoma-terrace.jpg"`. A drawing shows when there's no photo.
- `sample: false`, or delete the line, once it's a real listing

The current eight listings are examples. Replace them with real ones before launch.

**Founder**: in `index.html`, search for `[Founder's name]`. To add her photo, save it as `images/founder.jpg` and follow the comment in the "Our story" section.

**Logo**: the logo files were cut from a photo of the sign. When you have the original logo file, replace `images/logo-600.png` (around 600px wide, transparent background) and `images/logo-mark.png`.

## How bookings and enquiries work

There's no server. The inspection form opens WhatsApp (or the visitor's email app) with the booking filled in, and the visitor presses send. Bookings arrive in the business WhatsApp at +234 913 026 7383.

## Publishing on GitHub Pages

1. Push these files to the repo's `main` branch.
2. In the repo, go to **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. Add the custom domain: in **Settings > Pages > Custom domain**, enter `signatureandstone.com` and save. GitHub adds a `CNAME` file to the repo for you.
4. At your domain registrar, add these DNS records for `signatureandstone.com`:
   - Four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - A `CNAME` record for `www` pointing to `<your-github-username>.github.io`
5. Back in **Settings > Pages**, check that the custom domain shows `signatureandstone.com`, then tick **Enforce HTTPS** once it's available. That can take up to a day.

Note: GitHub Pages on a free account only works for **public** repos. To keep the repo private, you need GitHub Pro, or you can host on Netlify or Cloudflare Pages, which both serve private repos for free.
