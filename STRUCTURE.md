# Project Structure

## Current State (The Chaos)
Currently, all files are dumped into a flat `src/` directory without any grouping:
* `src/apiClient.js`
* `src/App.jsx`
* `src/Button.jsx`
* `src/CartItem.jsx`
* `src/cartService.js`
* `src/CartSummary.jsx`
* `src/CheckoutModal.jsx`
* `src/Dashboard.jsx`
* `src/EmptyState.jsx`
* `src/ErrorMessage.jsx`
* `src/formatCurrency.js`
* `src/index.css`
* `src/LoginForm.jsx`
* `src/loginService.js`
* `src/LogoutButton.jsx`
* `src/main.jsx`
* `src/Modal.jsx`
* `src/Navbar.jsx`
* `src/OrderCard.jsx`
* `src/OrdersList.jsx`
* `src/ordersService.js`
* `src/ProductCard.jsx`
* `src/ProductList.jsx`
* `src/productsService.js`
* `src/Spinner.jsx`
* `src/truncateText.js`
* `src/useCart.js`
* `src/useDebounce.js`
* `src/useLogin.js`
* `src/useProducts.js`

### Time-to-find estimate
If a new engineer joined this project today, it would take them approximately **4 hours** to confidently find the exact cart checkout logic, understand its dependencies, and ensure they are modifying the correct files because they have to sift through 30+ files to reverse-engineer the architecture.

## Target Structure (Feature-Based)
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
