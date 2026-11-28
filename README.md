# SmartDine Frontend Starter

A React + Vite frontend prototype for SmartDine. Includes customer ordering, local demo checkout, order tracking, recommendations, restaurant owner portal, menu management, orders, inventory, analytics, and kitchen display.

## Requirements
- Node.js 20.19+ or 22.12+ recommended
- npm

## Run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Demo behavior
- Data is stored in the current browser's `localStorage`.
- The owner and kitchen login forms accept any non-empty email/password. This is only a frontend simulation, not real authentication.
- Checkout creates a local order and adds it to the owner and kitchen order boards.
- Owner menu changes, inventory changes, cart, session and orders persist in the same browser.
- QR scanner is a placeholder: type the table number/token. Camera scanning can be added later.
- Payment is not connected. Checkout is a pay-at-restaurant demo.
- Menu nutrition/allergen details and seed orders are example data. Confirm real data before production use.
- Images load from Unsplash and require an internet connection.

## Demo links
- Customer home: `/`
- Menu: `/menu`
- QR/table entry: `/scan`
- Preferences/recommendations: `/recommendations`
- Cart: `/cart`
- Owner login: `/owner/login`
- Kitchen login: `/kitchen/login`

## Reset demo data
Open DevTools > Application > Local Storage and delete keys beginning with `smartdine_`, then refresh.

## Production gaps
This project is frontend-only. Before production, connect a backend and database, implement server-side authentication/authorization, server-side price calculation, validated QR tokens, real-time status updates, secure session handling, image hosting, and real verified nutrition/allergen data.
