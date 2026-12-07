# Golden Fork: Digital Menu and WhatsApp Ordering

Golden Fork’s mobile-friendly menu for Swahili cuisine in Mikocheni, Dar es Salaam. Diners can search dishes, build a cart, and enter delivery or office lunch details before sending an order to the restaurant through WhatsApp. The site drafts the message. It does not take payment or confirm fulfillment.

## Run locally

Use Node.js 22 LTS or newer and npm. 

```sh
git clone https://github.com/Corboy/Golden-Fork.git
cd Golden-Fork
npm ci
npm run dev
```

Open <http://localhost:8080>. The app uses React 18, TypeScript, Vite and Tailwind CSS. No service setup is required for the existing menu and order-draft flow.

## Where to make changes

- `src/data/golden-fork-menu.ts` contains dishes, menu categories and prices.
- `src/config/business.ts` contains restaurant details and the WhatsApp order destination. Update the structured metadata in `index.html` if the public contact details change.
- `src/contexts/CartContext.tsx` manages the basket; `src/components/OrderSection.tsx` handles checkout steps and constructs the message.
- `public/brand/`, `public/favicon.svg` and `public/site.webmanifest` are the public brand and install assets.

## Check and build

```sh
npm run test
npm run lint
npm run build
npm run preview
```

Search for a menu item, add it to the basket, and verify the delivery flow generates the right WhatsApp draft without sending it. The production build is written to `dist/`. Use a static host that rewrites client-side routes to `index.html`.

## Ownership

© Golden Fork — Swahili Cuisine. All rights reserved.
