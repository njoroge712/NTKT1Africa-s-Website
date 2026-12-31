# NTKT 1Africa

The website of **NTKT 1Africa**, an E-Lab think tank at the African Leadership University. We are working on cheaper, instant cross-border payments for Nigerian families and small businesses (SMEs), sent from a mobile app they already use.

The site explains the problem, our proposed solution, and our E-Lab journey. It also includes a clickable prototype of the payment feature.

> **NTKT is an independent student project.** It is not affiliated with OPay, and OPay has not endorsed it. The partnership on the site is a proposal. The prototype is a concept mockup and moves no real money.

---

## The problem in one line

A 2025 Duplo study found that Nigerian SMEs lose **$5,000 to $10,000 for every $100,000** they send across the border in a year. Our goal is to bring that down to **$700 to $2,000 by 2030**.

## What's on the site

| Section | What it shows |
|---|---|
| **Home** | Our mission, an interactive cost calculator and key numbers |
| **Problem** | The cost of cross-border payments for SMEs, with a chart |
| **Solution** | The partnership model, its benefits, and how it works in 3 steps |
| **Prototype** | A clickable mockup of the feature inside a mobile money app (see below) |
| **Team** | The five members, and how our home countries spell NTKT |
| **E-Lab journey** | Videos from each E-Lab challenge |
| **FAQ** | Common questions, including where the OPay partnership stands |
| **Contact** | How to reach us |

The site works in **English and French** (FR/EN button), in **light and dark mode**, and on phones.

---

## The prototype

The **See it in action** section has a working phone mockup. It shows how a **Send Abroad** feature could look inside the OPay app, a Nigerian mobile money app used by more than 45 million people.

### Try it

1. **Log in.** The test account is already filled in:
   - Phone: `0801 234 5678`
   - Password: `test1234`
2. **Open Send Abroad** on the home screen. It sits next to Airtime, Data and TV.
3. **Type an amount** in Naira (₦) and **pick a country**: Togo, Benin, Kenya or Tanzania.
4. Check what the receiver gets in their own currency, and the fee.
5. **Press Send** and enter **any 4-digit PIN** with the keypad, or type it on your keyboard.
6. You'll see a confirmation with a reference number. Your demo balance goes down by the amount sent.

Press **↺ Restart demo** (under the prototype intro) at any time to start over with a fresh ₦250,000 balance.

### What's real and what isn't

| Part | Status |
|---|---|
| Exchange rates | **Live** where possible, loaded from [open.er-api.com](https://open.er-api.com). If that fails, fixed rates are used (1 NGN ≈ 0.0945 KES, 0.405 XOF, 1.85 TZS). |
| Fee | Shows our **2030 goal** of at most 2%, next to today's 5–10%. It's an illustration, not a real price. |
| Balance, login, PIN | Simulated in the browser. Nothing is sent or stored. |
| Other buttons (Airtime, Data, Rewards…) | Show a "demo" message. Only Send Abroad works. |
| OPay name and logo | Used only to illustrate the idea. They belong to their owner. |

The phone mockup is in English on both language versions of the site, because it imitates an English-language app.

### Prototype code

- Screens (HTML): the `#prototype` section of [`index.html`](index.html)
- Logic: [`Scripts/prototype-app.js`](Scripts/prototype-app.js)
- Styles: [`Styles/sections/prototype.css`](Styles/sections/prototype.css)

**To add or change a country**, edit the `R` object at the top of `prototype-app.js`. Each entry sets the currency symbol, the fallback rate, the decimal places and the currency code. Then add a matching country button (`.chip`) in `index.html`:

```js
var R={Togo:{s:'CFA ',r:.405,d:0,c:'XOF'}, /* ... */};
```

**To change the test account**, edit the `login()` check in `prototype-app.js` and the prefilled values in `index.html`.

---

## Running it locally

It's a static site with no build step and no dependencies.

- **Quickest:** open `index.html` in a browser.
- **With a local server**, which behaves more like the live site:

  ```bash
  python -m http.server 8000
  # then open http://localhost:8000
  ```

To publish, push to GitHub and turn on **GitHub Pages** (Settings → Pages → deploy from the `main` branch, root folder).

## Project structure

```
index.html              The whole page
Styles/
  global/               Colours (variables.css), base styles, background, animations
  components/           Carousel and video player
  sections/             One file per page section
Scripts/
  theme-init.js         Applies the saved light/dark theme before the page shows
  theme-toggle.js       Light/dark button
  i18n.js               French translations and the FR/EN switch
  scroll-spy.js         Highlights the section in view, header glass, reading progress
  mobile-menu.js        Menu on small screens
  cost-calculator.js    Hero cost slider
  prototype-app.js      The phone prototype
  carousel.js           Journey videos: drag, keys, dots, elastic edges
  video-embed.js        Loads YouTube only when you press play
  reveal.js             Fade-in on scroll (off when reduced motion is on)
  whatsapp.js           Shows the WhatsApp button once a number is set
images/
  team/                 Team photos (a full size and a small "-360" copy)
  journey/              Video thumbnails (a full size and a small "-640" copy)
```

## Common edits

- **Text:** edit `index.html`. If the text also appears in French, update the matching entry in `Scripts/i18n.js`. Entries are matched by CSS selector, in page order.
- **Colours:** `Styles/global/variables.css`, with separate values for light and dark mode.
- **WhatsApp button:** put the team number in the `data-wa` attribute of `#waBtn` in `index.html`, country code first with no `+` (for example `2348012345678`). The button then appears.
- **A new journey video:** copy an `<article class="slide">` block in `index.html` and change the YouTube ID. Add its thumbnail to `images/journey/` as `<id>.jpg`, plus a 640px-wide copy named `<id>-640.jpg`. The dots and counter update on their own.

## Accessibility

- The main text and accent colours have been checked against WCAG AA contrast in both themes.
- Everything can be used with a keyboard, including the carousel and the prototype PIN pad.
- Animations are turned off for visitors who ask for reduced motion.
- The page includes a skip link and labels for screen readers.

## Team

- **John M. Njoroge** (Kenya), Team Lead
- **Olusomo Orebiyii** (Nigeria), Marketing Lead
- **Oluwalonimi Orebiyii** (Nigeria), Partnerships
- **Essi Bénédicte AHADJI** (Togo), Communications Manager
- **Innocent J. Chuwa** (Tanzania), Designer

Follow us on [YouTube](https://youtube.com/@ntkt1africa) and [Instagram](https://www.instagram.com/ntkt_africa).

## Sources

1. Duplo (2025). Study of cross-border payment costs for Nigerian SMEs.
2. Nairametrics (1 June 2026). [OPay hits 45 million users, expands merchant network to over 1 million nationwide](https://nairametrics.com/2026/06/01/opay-hits-45-million-users-expands-merchant-network-to-over-1-million-nationwide/).
