# ShopSpace — Product Catalogue with Axios

A modern, responsive product catalogue built with **React, Axios, and Tailwind CSS**, using the DummyJSON API to retrieve and display product information.

## Overview

ShopSpace allows users to explore products, search for specific items, filter by category, load additional products, and view detailed product information.

The application demonstrates how Axios can simplify API communication in a React application through a reusable service layer and custom hook.

## Features

- **Product Catalogue:** Displays products in a responsive grid with images, titles, prices, and ratings.
- **Loading Skeletons:** Provides visual feedback while products are loading.
- **Error Handling:** Displays helpful messages when API requests fail.
- **Category Filtering:** Dynamically retrieves categories and filters products.
- **Search:** Searches products using the DummyJSON search endpoint.
- **Request Cancellation:** Uses `AbortController` to cancel previous search requests.
- **Load More:** Retrieves additional products using pagination.
- **Product Details:** Opens a dialog displaying complete product information.
- **Responsive Design:** Adapts to desktop, tablet, and mobile screens.

## Technologies Used

- React
- JavaScript
- Axios
- Tailwind CSS
- Vite
- DummyJSON API

## Project Structure

```text
week6-axios-catalogue/
├── public/
├── src/
│   ├── api/
│   │   ├── client.js
│   │   └── products.js
│   ├── components/
│   │   ├── ErrorMessage.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductDialog.jsx
│   ├── hooks/
│   │   └── useProducts.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate into the project:

```bash
cd week6-axios-catalogue
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## API Integration

The project uses the [DummyJSON API](https://dummyjson.com/docs/products).

A reusable Axios instance is configured in `src/api/client.js`, centralizing the base URL, timeout, and request headers.

Product-related API functions are organized in `src/api/products.js`.

Available operations include:

| Function | Purpose |
|---|---|
| `getProducts()` | Retrieves products with pagination |
| `getCategories()` | Retrieves available categories |
| `getProductsByCategory()` | Filters products by category |
| `searchProducts()` | Searches products |
| `getProduct()` | Retrieves an individual product |

## Axios vs Fetch API — Reflection

### 1. Three things that were shorter with Axios

1. **Automatic JSON parsing:** Axios automatically provides response data through `response.data`, so there is no need to call `.json()` separately.
2. **Query parameters:** Axios supports a `params` configuration object, making pagination and search requests cleaner.
3. **Centralized configuration:** Creating a reusable Axios instance allows the base URL, timeout, and headers to be configured once instead of repeating them in every request.

### 2. One thing I still had to handle manually

I still needed to manage loading states, error handling, request cancellation, and React component state. Axios simplifies HTTP requests, but it does not automatically manage the application's UI state.

## Learning Outcomes

Through this exercise, I practiced:

- Creating a reusable Axios service layer.
- Making asynchronous API requests.
- Managing API data with React hooks.
- Fetching multiple resources in parallel with `Promise.all()`.
- Implementing search with request cancellation.
- Handling pagination and category filtering.
- Displaying loading and error states.
- Retrieving individual product details.

## Author

**Ritha IRAGENA**

SheCanCODE — Week 6, Day 2 Workshop

---

*Built with React and Axios.*
