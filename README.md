# Surya Cafe · Estate to Cup

An editorial scrollytelling website for **Surya Cafe**, an Indian tea and coffee shop showcasing single-origin **Masala Chai**, **Madras Filter Coffee**, and **Kashmiri Saffron Kahwa**.

Inspired by the warm, minimal, scroll-choreographed showcase aesthetic of `brocksbushes.moonshiners.co.uk`.

![Surya Cafe — Signature Indian Tea & Coffee Trio](assets/hero-trio.jpg)

---

## Signature Brews

| Kulhad Masala Chai | Madras Filter Coffee | Kashmiri Saffron Kahwa |
| :---: | :---: | :---: |
| ![Kulhad Masala Chai](assets/masala-chai.jpg) | ![Madras Filter Coffee](assets/filter-coffee.jpg) | ![Kashmiri Saffron Kahwa](assets/saffron-kahwa.jpg) |
| Assam CTC simmered with crushed cardamom, ginger, cinnamon & whole milk · **₹90** | 80:20 Chikmagalur Arabica & chicory pulled frothy in brass davara · **₹80** | Darjeeling green tea with Pampore saffron, rose petals & toasted almonds · **₹140** |

---

## Features

- **Animated Kulhad Preloader** — SVG terracotta kulhad vessel that fills with wavy chai liquid and rising steam (`0% → 100%`).
- **Editorial Typography & Warm Palette** — `DM Serif Display` headlines paired with `Inter` body text, letter-by-letter staggered reveals, and smooth background tint shifts per drink.
- **Scroll-Choreographed Visual Stage** — Sticky full-viewport sections with smooth lerped crossfades, zoom, drift, and subtle mouse parallax.
- **Ambient Canvas Effects** — Lightweight HTML5 Canvas rendering delicate rising steam wisps, sunlit dust motes, and drifting botanical flecks.
- **Edge-Free Frosted Blur Cards** — Soft CSS `mask-image` radial gradients behind `backdrop-filter: blur(14px)` for crisp readability over imagery.
- **Interactive Menu & Order Bag Drawer** — Category filters (`All`, `Chai`, `Coffee`, `Bites`), quick-add buttons, live `+ / −` quantity controls, GST (5%) calculation, `Dine-in / Takeaway` toggle, and instant order token confirmation.
- **Visit & Hours Modal** — Clean hours, location, and contact dialog with `ESC` and click-outside support.

---

## Project Structure

```text
surya-cafe/
├── index.html
├── styles.css
├── app.js
└── assets/
    ├── hero-trio.jpg
    ├── masala-chai.jpg
    ├── filter-coffee.jpg
    └── saffron-kahwa.jpg
```

---

## Running Locally

No build step or dependencies required — just serve the folder with any static server:

```bash
python -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173) in your browser.

---

## Visit Surya Cafe

**Surya Cafe**  
42 Temple Courtyard Lane, T. Nagar, Chennai, Tamil Nadu 600017  
- **Mon – Fri:** 6:30 AM – 10:00 PM  
- **Sat – Sun:** 6:00 AM – 11:00 PM  
- **Phone:** +91 98400 00000  
- **Email:** hello@suryacafe.in
