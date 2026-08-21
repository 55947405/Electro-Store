# ElectroStore - Complete MERN Stack E-commerce Application

Welcome to the ElectroStore repository. This is a full-stack, production-ready e-commerce platform built using the MERN stack (MongoDB, Express.js, React, Node.js) with a strict MVC architecture.

## Features Included
1. **Authentication & Authorization**: Role-based access control (Admin, Seller, Buyer) using JWT and bcrypt.
2. **Product Catalog**: View, filter, and search products.
3. **Cart & Checkout**: Persistent cart functionality utilizing React Context API, integrated with Razorpay Test Mode for seamless dummy payments.
4. **Dashboards**: Dedicated dashboards for Sellers (to manage their products) and Admins (to view all products and orders).
5. **Modern UI**: Fully styled with Tailwind CSS providing a responsive, sleek, and premium aesthetic.

## MVC Architecture (Backend)
The backend strictly follows the **Model-View-Controller** pattern:
- **Models** (`backend/models/`): Defines the Mongoose schemas (User, Product, Cart, Order) representing our data layer.
- **Views**: The React Frontend acts as our view layer, completely decoupled from the backend logic.
- **Controllers** (`backend/controllers/`): Contains the business logic, interacting with models and returning JSON responses to the frontend.
- **Routes** (`backend/routes/`): Maps specific URL endpoints to their respective controller functions.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed locally (running on `mongodb://localhost:27017`) or a MongoDB Atlas URI.

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory with the following (already provided in the generated code, but update the Razorpay keys):
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/electrostore
   JWT_SECRET=supersecretjwtkeyfor_electrostore
   RAZORPAY_KEY_ID=your_razorpay_test_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_test_secret
   ```
4. **Seed the Database** (Optional but recommended for testing):
   ```bash
   node seedData.js
   ```
   *This will create test accounts: admin@example.com, seller@example.com, buyer@example.com (Password for all: `123456`) and some mock products.*
5. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 3. Testing Razorpay (Test Mode)
When testing the checkout flow:
1. Ensure your backend `.env` contains valid Razorpay test credentials.
2. In `frontend/src/pages/Checkout.jsx`, ensure the Razorpay script `options.key` matches your Test Key ID.
3. During checkout, use the dummy card details provided by Razorpay (e.g., Card Number: `4111 1111 1111 1111`, any future expiry date, any CVV).

## Deployment Guidance

1. **Database**: Host your MongoDB database on **MongoDB Atlas**. Update the `MONGO_URI` in your production environment.
2. **Backend**: Deploy the Node.js server to platforms like **Render**, **Railway**, or **Heroku**. Ensure all `.env` variables are added to the platform's secret settings.
3. **Frontend**: Build the React app (`npm run build`) and deploy the `dist` folder to platforms like **Vercel** or **Netlify**. Update the Axios `baseURL` in `AuthContext.jsx` and `CartContext.jsx` to point to your live backend URL instead of `localhost:5000`.

## Why Context API over Redux?
For this project, React's built-in **Context API** is utilized instead of Redux. It provides sufficient global state management (for Auth and Cart) without the excessive boilerplate and steep learning curve of Redux, making the codebase cleaner, more maintainable, and perfect for an intermediate MERN project.
