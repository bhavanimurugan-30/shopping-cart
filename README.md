# ZEIT – Fresh Grocery E-Commerce Application

A React + TypeScript frontend internship project based on the original ZEIT grocery-store concept. The application uses Chakra UI for the interface, Redux Toolkit for cart state, TanStack Query for API communication, and JSON Server as a mock backend.

## Features
- Responsive home page with product search and category filters
- Product cards with add-to-cart interaction
- Cart quantity controls, item removal, subtotal and delivery calculation
- Checkout form with basic browser validation
- Mock API order creation and order history
- Order confirmation page
- Cart persistence using localStorage
- Lazy-loaded route pages
- Context API + useReducer for shared shop preferences
- TypeScript interfaces for products, cart items, customers and orders

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
Open two terminals in the project folder.

Terminal 1 – install dependencies and start Vite:
```bash
npm install
npm run dev
```

Terminal 2 – start the mock backend:
```bash
npm run api
```

Vite normally runs at `http://localhost:5173` and JSON Server at `http://localhost:3001`.

## Build
```bash
npm run build
```

## Mock API endpoints
- `GET http://localhost:3001/products`
- `GET http://localhost:3001/products/1`
- `GET http://localhost:3001/orders`
- `POST http://localhost:3001/orders`

Product and order data are stored in `db.json`. JSON Server writes newly created orders to this file.

## Technology mapping
| Technology | Where it is used |
|---|---|
| React | Component-based UI |
| TypeScript | Product, cart, customer and order types |
| Chakra UI | Layout, forms, buttons, cards and responsive styling |
| Redux Toolkit | Global shopping cart state |
| useSelector / useDispatch | Reading and updating Redux cart state |
| TanStack Query | Product fetching and order mutations/queries |
| Context API + useReducer | Shared shop display preferences |
| useCallback | Stable add-to-cart callback in product cards |
| Child-to-parent communication | ProductCard calls the parent-provided `onAdd` callback |
| React Router + lazy | Navigation and code splitting |
| JSON Server | Mock backend for products and orders |

## Learning topics not mixed into this implementation
Tailwind CSS and Microsoft Fluent UI were part of the learning topics. This project uses Chakra UI as its single component/styling system to keep the interface consistent. The other UI libraries can be demonstrated separately in small practice exercises if required by the mentor.

## Important project note
This is a frontend application using a mock API, not a production backend. It does not implement real authentication, payment processing, inventory management or secure customer data storage. Use sample details only during demonstration.
