# Foodie Website (React + Material UI)

Frontend-only affordable food discovery web app for Chennai, redesigned with **React**, **Vite**, and **Material UI (MUI v7)** matching the custom **Foodie** logo theme.

## Features

- **Custom Brand Theme** — Berry pink, electric cyan, golden mango & midnight indigo palette matched to `foodie-logo.png`, with crisp vector favicon (`favicon.svg`).
- **Staggered Hero Gallery** — Visual showcase of curated Chennai food picks with quick CTA for deals under ₹100.
- **Interactive Foods Menu** — 7 categories (Biryani, Burger, Pizza, Vegetarian Foods, French Fries, Juice & Shakes, All Tiffin Foods) and 35+ curated dishes with live search, platform filters (`Swiggy`, `Zomato`, `McDonald's`), budget filters, and a Veg-Only toggle.
- **Saved Picks Drawer** — Bookmark favorite dishes locally using `localStorage`.
- **Dish Detail Modal & Contact Form** — Clean detail dialogs and a frontend-only suggestion form with confirmation feedback.

## Project Structure

```text
foodie-react/
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── components/
│   ├── data/
│   ├── App.jsx
│   ├── main.jsx
│   └── theme.js
├── index.html
├── package.json
└── vite.config.js
```

## Run Locally

```bash
cd foodie-react
npm install
npm run dev
```

To build for production:

```bash
cd foodie-react
npm run build
```

© 2026 Foodie. All Rights Reserved.
