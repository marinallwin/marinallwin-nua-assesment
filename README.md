# Nua Store

E-commerce frontend built with React and SCSS.

## Setup

Need Node 18 or higher.

```bash
npm install
npm run dev
```

App opens at `http://localhost:5173`

## Build

```bash
npm run build
npm run preview
```

## What It Does

- Product listing from Fake Store API
- Product detail pages with image gallery
- Color and size selection
- Shopping cart that saves to localStorage
- Stock indicators (in stock, low stock, sold out)
- Works on mobile and desktop

## Tech

- React 19
- React Router 7
- Sass/SCSS modules
- Vite

## Project Structure

```
src/
├── components/     - UI components (Navbar, ProductCard, etc)
├── pages/          - Home and ProductDetail
├── context/        - CartContext for global state
├── services/       - API calls
├── data/           - Product metadata (variants, stock)
└── styles/         - Global styles and variables
```

## How It Works

**State:** Using Context API for the cart. Keeps it simple since we're just managing cart items.

**Styling:** SCSS modules for each component. Variables file keeps colors and spacing consistent.

**API:** Fetches from Fake Store API. Added local metadata for colors/sizes/stock since the API doesn't provide that.

**Storage:** Cart saves to localStorage so it survives page refresh.

**URLs:** Product variants go in the URL (`/product/1?color=Black&size=M`) so you can share links.

## Known Issues

- Only products 1-2 have variant data
- Loading states are basic
- No real backend

## Running Tests

```bash
npm test
```

7 tests covering variant selection and cart functionality.

## Scripts

- `npm run dev` - dev server
- `npm run build` - production build
- `npm run preview` - preview build
- `npm run lint` - run linter
- `npm test` - run tests

## Live Demo

https://marinallwin-nua-assesment.vercel.app/

## Notes

See DECISIONS.md for more details on technical choices.
