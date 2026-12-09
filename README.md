# Plyavi Residency

Website for **Plyavi**, a Week −1 civic residency: visiting builders and local partners arrive seven days before Devcon, ETHGlobal, EthCC and regional Ethereum events to ship free, open-source tools for the host city.

The page is static HTML, CSS and JavaScript with no build step.

## Structure

| File | What it holds |
| --- | --- |
| `index.html` | All page content and markup, including the inline route map and stepwell illustration |
| `styles.css` | Design system: paper, ink and one accent (terracotta in light, mint in dark), Fraunces / Inter / JetBrains Mono |
| `app.js` | Day-by-day timeline, filters, problem briefs, application and sign-up forms, theme, scroll progress |
| `assets/` | Risograph illustrations (WebP + JPEG, two sizes), favicon, social card (`og.jpg`) |

Page order follows the review: hero with Apply, founding-partner strip, then sections numbered as a countdown from Day −07 to Day 00 (how it works, terms, who it is for, the week, cities, what we build, partners), FAQ, and a closing Apply and sign-up block.

## Before launch

Open `app.js` and fill in `CONFIG` at the top:

```js
const CONFIG = {
  formEndpoint: '',  // URL that accepts a JSON POST, e.g. a Formspree or Getform endpoint
  contactEmail: '',  // fallback address for the email button
  nextCity: null     // { name: 'City', event: 'Devcon', dayZero: '2027-01-01T09:00:00+05:30' }
};
```

- With `formEndpoint` set, applications, partner briefs, sponsor enquiries and the sign-up form are sent as JSON (each payload has a `type` and `role`).
- Without it, applicants see their details with Copy and (if `contactEmail` is set) Send by email buttons.
- Setting `nextCity` turns the hero chip into a live countdown to Day −07.

Content rules the page follows: only confirmed terms are shown as confirmed, nothing is invented (no stats, partner logos, dates or people). Add those as they become real.

## Running locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.
