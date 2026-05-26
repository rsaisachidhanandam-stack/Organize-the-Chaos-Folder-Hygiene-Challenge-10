# Project Structure

## Current State (The Chaos)
Currently, all files are dumped into a flat `src/` directory without any grouping. This includes UI components, hooks, utilities, and disparate feature components (auth, cart, products, dashboard, orders) all living next to each other.

### Time-to-find estimate
If a new engineer joined this project today, it would take them approximately **4 hours** to confidently find the exact cart checkout logic, understand its dependencies, and ensure they are modifying the correct files because they have to sift through 30+ files to reverse-engineer the architecture.

## Final Folder Tree (Feature-Based)
```text
src/
├── features/
│   ├── auth/
│   │   ├── LoginForm.jsx
│   │   ├── LogoutButton.jsx
│   │   ├── loginService.js
│   │   └── useLogin.js
│   ├── cart/
│   │   ├── CartItem.jsx
│   │   ├── CartSummary.jsx
│   │   ├── CheckoutModal.jsx
│   │   ├── cartService.js
│   │   └── useCart.js
│   ├── products/
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   ├── productsService.js
│   │   └── useProducts.js
│   ├── orders/
│   │   ├── OrderCard.jsx
│   │   ├── OrdersList.jsx
│   │   └── ordersService.js
│   └── dashboard/
│       └── Dashboard.jsx
├── components/
│   ├── Button.jsx
│   ├── Modal.jsx
│   ├── Spinner.jsx
│   ├── EmptyState.jsx
│   ├── ErrorMessage.jsx
│   └── Navbar.jsx
├── hooks/
│   └── useDebounce.js
├── utils/
│   ├── formatCurrency.js
│   └── truncateText.js
├── services/
│   └── apiClient.js
├── App.jsx
├── main.jsx
└── index.css
```

## Folder Rules

### `features/`
Folders for each product feature: auth, cart, orders, dashboard, products. Each feature folder owns its own components, hooks, services, and utils. If it only makes sense in the context of one feature, it lives here. For example, `CheckoutModal.jsx` is highly specific to the cart experience and belongs in `features/cart/`.

### `components/`
Shared UI components utilized by multiple features. These are generic UI elements like `Button`, `Modal`, `Spinner`, or `ErrorMessage`. The test: if two different features import it, it belongs in components/. If only one feature uses it, it belongs in its respective feature folder.

### `hooks/`
Shared custom hooks that are NOT tied to one feature. They encapsulate generic logic that is useful throughout the app. For example, `useDebounce` is a hook that can be applied to any input, whereas `useCart` is highly specific and belongs inside `features/cart/`.

### `utils/`
Pure functions. No React imports and no side effects. Just simple input → output pure JavaScript functions. Functions like `formatCurrency(amount)` or `truncateText(str)` are excellent examples because they can be tested in isolation with zero imports.

### `services/`
The base API configuration and shared external service logic used across features. An example is `apiClient.js` which configures the root base URL and request headers. Feature-specific API calls like `ordersService.js` belong in `features/orders/`.

## Decision Tree (Where does this file go?)

When adding a new file to the codebase, ask these four questions in order:

1. **Q1: Is it used by exactly one feature?**
   - YES → `features/[feature-name]/` | NO → continue to Q2
2. **Q2: Is it a UI component (renders JSX)?**
   - YES → `components/` | NO → continue to Q3
3. **Q3: Is it a custom React hook (starts with use)?**
   - YES → `hooks/` | NO → continue to Q4
4. **Q4: Is it a pure function with no React dependency?**
   - YES → `utils/` | NO → `services/`

## Adding a New Feature
1. Create a new directory inside the features folder: `src/features/[feature-name]/`.
2. Add the feature's components, hooks, and services exclusively inside this folder.
3. If one of its components becomes shared with another feature later, extract it and move it up to `src/components/`.
4. Update `STRUCTURE.md` (this file) with the new feature folder representation.

## Before vs After

**Before:** The codebase employed a chaotic flat structure where all 30+ files lived in the root `src/` directory. There was no visual intent; `Button.jsx` lived right next to `cartService.js` and `App.jsx`. Finding specific logic, such as cart checkout logic, required opening arbitrary files to trace dependencies or using full-text search, making onboarding and debugging remarkably slow.

**After:** We adopted a feature-sliced architecture that naturally answers "Where does X go?". Files are co-located by domain. For example, `CheckoutModal.jsx` is now intuitively located at `src/features/cart/CheckoutModal.jsx`. If an engineer needs to modify how the cart works, they know all the relevant UI components, hooks, and services live exclusively in the `cart` directory, drastically reducing cognitive load.
