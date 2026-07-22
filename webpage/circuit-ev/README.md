# Circuit — EV Charging Network Website

**Module:** COM109 Client-Side Development — Coursework Two
**Theme:** Circuit, a nationwide EV (electric vehicle) charging membership service.

## Project theme

Circuit is a fictional business that gives electric vehicle owners a single
membership covering home charger installation, workplace charging partners,
urban fast-charge hubs, and highway superchargers.

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Landing page: value proposition, network stats, how membership works |
| Charging Network | `network.html` | Interactive information page — click any of the 4 networks to reveal live stats (jQuery `slideToggle`) |
| Join Circuit | `signup.html` | Web form: membership sign-up with full client-side validation and `localStorage` |

## Folder structure

```
circuit-ev/
├── index.html
├── network.html
├── signup.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── bg-circuit.svg   (background image, used on every page)
│   └── favicon.svg      (favicon, used on every page)
└── README.md
```

## Key techniques used (mapped to the module learning outcomes)

- **Semantic HTML5**: `header`, `nav`, `main`, `section`, `article`, `fieldset`/`legend`, `footer`.
- **CSS Flexbox & Grid**: nav bar and footer use Flexbox; card/station layouts use CSS Grid (`auto-fit`/`minmax`).
- **CSS transitions & animation**: hover states on cards/buttons, an animated "charge bar" (`@keyframes charge-sweep`), and animated form-entry rows.
- **JavaScript & jQuery**: all interactivity in `js/main.js` uses jQuery (`$(...)`, event handlers, `slideToggle`, `slideUp`).
- **Dynamic event handling**: clicking a station card on the network page expands/collapses its details (accordion behaviour), with `aria-expanded` kept in sync for screen readers.
- **Form validation**: name, email, phone, vehicle, plan, charging habits and terms checkbox are all validated on `blur`/`change` and again on submit, with inline error messages.
- **Client-side storage**: submitted sign-ups are saved to `localStorage` under the key `circuitMembers`, re-rendered on page load, and can be individually removed.
- **Accessibility**: skip link, visible focus states, labelled form controls, `aria-live` regions for errors and status messages, `prefers-reduced-motion` support, sufficient colour contrast.

## Team roles

_Replace this section with your group's actual names and contributions before submission, e.g.:_

- **[Name 1]** — Home page, CSS design system, background image/favicon
- **[Name 2]** — Charging Network page, jQuery reveal/accordion interactions
- **[Name 3]** — Sign-up form, validation logic, localStorage
- **[Name 4]** — Accessibility pass, README, testing across pages

## Git repository

_Add the link to your group's shared Git repository here._

## Running the project

No build step is required. Open `index.html` in any modern browser, or serve
the folder with any static file server. An internet connection is needed
once, to load the Google Fonts and jQuery CDN links.
