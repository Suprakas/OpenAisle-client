# OpenAisle

An accessibility-first online store for headphones, speakers and assistive tech, built with React.

Shoppers can browse, filter and search products, use a cart, check out in three steps and track their orders. Admins manage the catalogue. High-contrast mode, larger text and reduced motion are built in and saved to the user's account.

**Live demo:** _add your Vercel link_ · **API:** [openaisle-api](https://github.com/webdev2026org/Automate-backend)

Demo login: `shopper@openaisle.dev` / `Shopper@12345`

## Features

- **Shop:** debounced search, category/brand/price/rating/stock filters, sorting and pagination. Every filter lives in the URL, so refresh, Back and shared links all work.
- **Product page:** quantity picker, Buy now, keyboard-friendly tabs, related products.
- **Cart:** Redux Toolkit, saved in the browser, so a guest's cart survives refresh and login. Promo codes are checked by the server.
- **Checkout:** three steps (Shipping → Payment → Review) managed with `useReducer`. Errors are announced and focus moves to the first invalid field. Saved addresses can be reused.
- **Account:** order history and order details, profile and saved addresses, accessibility settings.
- **Admin:** product table with search, filter, add, edit and delete. Only admins can reach it; the API enforces the same rule.
- **Accessibility:** skip link, visible focus rings, labelled controls, focus-trapped modals, ARIA tabs and live regions, high-contrast and text-size themes, reduce-motion setting.
- **States everywhere:** skeleton loaders, empty states, error states with retry, a 404 page and a crash fallback.

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19, Vite, JavaScript |
| Routing | React Router (data router, nested layouts, route guards) |
| State | Redux Toolkit (cart) · Context (auth, accessibility preferences, toasts) · `useReducer` (checkout) · URL search params (shop filters) |
| Styling | Tailwind CSS v4 with design tokens (CSS variables) and `clsx` variants |
| Components | Own UI kit: Button, form fields, Modal, ConfirmDialog, Toast, Tabs, Pagination, Stepper, Badge, StarRating, QuantityStepper, skeleton/empty/error states |
| Testing | Vitest + React Testing Library |
| Quality | ESLint (react-hooks rules), Prettier |
| Deploy | Vercel via GitHub Actions (`development` → preview, `main` → production) |

## Why each kind of state lives where it does

| State | Tool | Reason |
|---|---|---|
| Cart | Redux Toolkit | Used on many pages, changes often, saved to localStorage |
| Logged-in user, accessibility settings | Context | Read everywhere but changes rarely |
| Checkout steps and form | `useReducer` | Many related values that change together; transitions are easy to test |
| Shop filters | URL | Shareable, bookmarkable, and Back works |
| Server data | `useRequest` hook | Loading/error handling and request cancellation in one place |

## Project structure

```
src/
├── app/            store, router, providers
├── layouts/        RootLayout (header/footer), AccountLayout, AdminLayout
├── pages/          one component per route
├── features/       auth, products, cart, checkout, orders, accessibility, admin
├── components/
│   ├── ui/         reusable UI kit
│   └── layout/     Navbar, Footer
├── hooks/          useRequest, useDebounce, useFocusTrap, useDocumentTitle
├── lib/            apiClient, storage, format, pagination
├── constants/      catalogue options
└── styles/         index.css (Tailwind + design tokens + accessibility themes)
```

Imports only point "down": pages use features, features use `components/ui` and `lib`, and `components/ui` knows nothing about the business.

## Run locally

```bash
npm install
cp .env.example .env        # set VITE_API_URL to your API, e.g. http://localhost:5000
npm run dev                 # http://localhost:5173
```

Start [openaisle-api](https://github.com/webdev2026org/Automate-backend) first and run its seed script to get demo products and logins.

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm test` | Unit and component tests |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

## Roadmap (v2)

TypeScript, Playwright end-to-end tests in CI, lazy-loaded routes with Lighthouse before/after numbers, admin orders and dashboard, wishlist, reviews, an AI shopping assistant, and refresh tokens in httpOnly cookies.
