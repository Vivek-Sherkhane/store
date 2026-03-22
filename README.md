# Store

A product listing app built with Next.js. Browse products fetched from [DummyJSON](https://dummyjson.com) and add them to a cart that persists across page reloads.

## Features

- Product listing with grid layout
- Product detail page
- Add/remove items from cart
- Cart persists via localStorage

## Requirements

- Node.js 18+
- npm, yarn, or pnpm

## Getting Started

**1. Clone the repository**

```bash
git clone https://github.com/Vivek-Sherkhane/store.git
cd store
```

**2. Install dependencies**

```bash
npm install
```

**3. Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Approach & Design Choices

**File-based routing** — Next.js App Router was used so each page is just a file. `/app/page.tsx` is the product listing and `/app/products/[id]/page.tsx` is the dynamic product detail page. No router config needed.

**React Context for cart state** — The cart lives in a single `CartContext` that wraps the entire app via `layout.tsx`. This means any page or component can read or update the cart without prop drilling.

**Cart persistence with localStorage** — Cart state is saved to `localStorage` on every change and restored after hydration. To avoid a hydration mismatch (server renders empty cart, client has saved items), the cart always starts as `[]` and loads from localStorage only after the component mounts on the client.

**Shared layout for the header** — The navbar and cart sidebar are placed in `layout.tsx` via a `Header` component so they appear on every page without repeating code.

**DummyJSON as the data source** — No backend needed. Products are fetched directly from `https://dummyjson.com/products` on the client side, keeping the setup simple.

## Tech Stack

- [Next.js 16](https://nextjs.org)
- [React 19](https://react.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [DummyJSON API](https://dummyjson.com)
