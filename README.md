# React Product Catalog (MUI Edition)

This project is a high-fidelity frontend prototype for a full-stack "Product Catalog" application. It is built with **React** and **Material-UI (MUI)** and runs **entirely in the browser** by simulating a backend.

This application is designed to fulfill the UI/UX requirements for both customer-facing product browsing and internal admin-level analytics.

**Live Demo**: [https://product-catalog-app-delta.vercel.app/](https://product-catalog-app-delta.vercel.app/)

---

## 🚀 About This Project

This application provides a complete, interactive user interface without requiring a database or a live server. All backend logic, data fetching, and database operations are simulated by a **mock API** located in `src/mockApi.js`.

This "mocked" approach allows for rapid frontend development, component testing, and user experience refinement. The application behaves *as if* it were connected to a real MongoDB database and a Node.js/Express backend, providing a realistic development experience.

### Key Architectural Features:
* **Component-Based:** Built with modern React (using Hooks) for reusable and maintainable components.
* **Mock API:** The `src/mockApi.js` file simulates asynchronous API calls using `async/await` and `Promise`, complete with artificial network delays to mimic real-world loading.
* **State Management:** Uses React's `useState` and `useEffect` hooks to manage component-level state for filters, data fetching, and loading spinners.
* **Client-Side Routing:** Utilizes `react-router-dom` to create a seamless, multi-page experience between the customer and admin sections.

---

## ✨ Features Implemented

The app is divided into two main sections, both accessible from the main navigation bar.

### 1. Customer View (Homepage: `/`)

This is the primary product browsing interface, designed for a clean and intuitive customer experience.

* **Advanced Filtering & Search:**
    * **Text Search:** A `TextField` allows users to search by product name or description. The mock API simulates a text-index search.
    * **Category Filter:** A `Select` dropdown is dynamically populated from the mock API's category "collection."
    * **Stock Filter:** A `Select` dropdown allows users to view "All," "In Stock," or "Out of Stock" items.
* **Responsive Product Grid:**
    * Displays all products using a responsive MUI `Grid` container.
    * Each product is rendered as an MUI `Card` component, featuring a `CardMedia` image, product details, and price.
* **Stock Status:** Products are clearly marked with a "success" (In Stock) or "error" (Out of Stock) MUI `Chip` component.
* **Loading State:** A `CircularProgress` (spinner) is shown while the mock API is "fetching" products, improving the perceived performance.

### 2. Admin Dashboard (`/admin`)

A private, internal-facing dashboard showing key metrics about the product catalog. This simulates the analytics features outlined in the project's "Phase 4" plan.

* **Analytics Cards:**
    * Uses a `Grid` layout to display key statistics in individual `Card` components.
    * **Total Products:** A live count of all products in the mock database.
    * **Products In Stock:** A count of products where `stock > 0`.
    * **Products Out of Stock:** A count of products where `stock === 0`.
* **Top Viewed Products:**
    * A `Paper` component lists the "Top 5 Most Viewed Products."
    * This data is calculated by the mock API, which tracks a `views` count for each product. This count is incremented in the `getProductById` function, simulating a real analytics tracker.

---

## 🛠️ Tech Stack

* **Core:** React 18 (with Hooks)
* **Build Tool:** Vite
* **UI Library:** Material-UI (MUI) v5
* **UI Dependencies:**
    * `@mui/material`: Core components (Cards, Buttons, Grid)
    * `@mui/icons-material`: Icons
    * `@emotion/react` & `@emotion/styled`: MUI's styling engine
    * `@fontsource/roboto`: Default MUI font
* **Routing:** React Router v6
* **Language:** JavaScript (ES6+)

---

## 🏃‍♂️ How to Run Locally

Follow these instructions to get the project running on your local machine for development and testing.

1.  **Clone the repository:**
    ```bash
    # (Replace with your repository URL)
    git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd my-catalog-app
    ```

3.  **Install all dependencies:**
    This command reads the `package.json` file and installs all required libraries (React, MUI, etc.).
    ```bash
    npm install
    ```

4.  **Run the development server:**
    This command starts the Vite development server.
    ```bash
    npm run dev
    ```

5.  **Open in browser:**
    The application will now be running and accessible at `http://localhost:5173`. The terminal will confirm the URL.

---

## 📈 Future Enhancements (Next Steps)

This frontend-only project is the perfect base for building a full-stack MERN application. The next logical steps would be:

* **Build the Real Backend:** Create a Node.js and Express server.
* **Implement Admin CRUD:**
    * Create a `LoginPage.jsx` to consume the `login()` endpoint.
    * Create a protected `/admin/products` route.
    * Build a `ProductForm.jsx` to allow admins to create, update, and delete products (using the `createProduct`, `updateProduct`, and `deleteProduct` mock functions).
* **Connect to MongoDB:** Replace the `mockApi.js` file with `fetch` or `axios` calls to the live backend, connect the backend to a MongoDB Atlas database, and replace the mock data with real Mongoose schemas.
* **Implement Toast Notifications:** Add a library like `react-hot-toast` to provide user feedback for actions like "Product Deleted," as specified in the original project plan.
