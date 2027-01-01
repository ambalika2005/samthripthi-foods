import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import WholesalePage from "./pages/WholesalePage";
import { CartProvider } from "./context/CartContext.jsx";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPageTemp.jsx";
import "./App.css";


function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/products" element={<ProductsPage />} />

          <Route path="/products/:slug" element={<ProductDetailsPage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="/wholesale" element={<WholesalePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
  
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;