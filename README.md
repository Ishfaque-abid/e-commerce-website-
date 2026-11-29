# Product Explorer

A beginner-friendly React + Vite app that fetches products from FakeStore API.

## Features
- Fetches products from `https://fakestoreapi.com/products`
- Loading and error messages
- Search products by title
- Filter by category
- Add/remove favorite products
- Saves favorites in browser `localStorage`

## Run the project

1. Install Node.js (LTS) if it is not installed.
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

## Main files
- `src/App.jsx`: fetches API data and manages search, category and favorites.
- `src/components/ProductCard.jsx`: displays one product card.
- `src/index.css`: styles the app.
- `src/main.jsx`: starts the React application.

## API
FakeStore API: https://fakestoreapi.com/
