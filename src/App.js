// src/App.js
import About from "./pages/About";
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartSidebar from "./components/Cartsidebar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";




function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
// Add item
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    setIsCartOpen(true);
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Increment quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // Decrement quantity
  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
          : item
      )
    );
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        {/* Navbar */}
        <Navbar
          cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
          onCartClick={() => setIsCartOpen(true)}
        />

        {/* Routes */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/products"
              element={<ProductList addToCart={addToCart} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout cart={cart} />} />

          </Routes>
        </div>

        {/* Cart Sidebar */}
        <CartSidebar
          cartItems={cart}
          removeFromCart={removeFromCart}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />

        {/* ✅ Footer अब हर पेज पर दिखेगा */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
// ✅ Simple Page Components
function Home() {
  return (
    <div className="p-6 text-center">
      {/* Logo Image with animation */}
      <motion.img
        src={require("./Assets/logo.jpg")}
        alt="Shekhzada Bags Logo"
        className="mx-auto w-40 h-40 object-contain mb-6 drop-shadow-lg rounded-full"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Stylish Heading with animation */}
      <motion.h2
        className="text-4xl font-extrabold text-purple-700 mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Welcome to Shekhzada Brother's
      </motion.h2>

      {/* Description with fade-in */}
      {/* Description with fade-in */}
<motion.p
  className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1, duration: 1 }}
>
  Your trusted destination for eco-friendly, durable and stylish{" "}
  <span className="font-semibold text-purple-600">non-woven bags</span>.
  Designed for your businesses with Extra Strength, Premium Looks & best for
  Showrooms, Garments, Grocery. Perfect for Weddings, Parties Events with
  Custom Name & Logo Printing.
  <br />
  <span className="font-bold text-purple-700 text-lg block mt-3">
    Bulk Orders Available – Plain & Printed Bags for All Needs.
    <br />
    Contact SHEKHZADA BROTHER'S Today!
  </span>
</motion.p>

      {/* Hero Banner Section */}
{/* Hero Banner Section */}
<section
  className="relative bg-cover bg-center h-[400px] flex items-center justify-center text-center"
  style={{ backgroundImage: "url('/assets/banner.jpg')" }}
>
  <div className="bg-black bg-opacity-50 p-6 rounded-lg">
    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
      Premium Quality Non-Woven Bags
    </h1>
    <p className="text-lg text-gray-200 mb-6">
      Durable • Eco-Friendly • Custom Printing Available
    </p>
    <a
      href="/products"
      className="bg-purple-600 hover:bg-purple-800 text-white px-6 py-3 rounded-lg font-semibold shadow-md"
    >
      Shop Now
    </a>
  </div>
</section>
{/*Featured product section*/}
{/* WHY CHOOSE SECTION */}
      <motion.div
        className="bg-gray-50 p-8 rounded-2xl shadow-lg max-w-4xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          WHY CHOOSE <span className="text-purple-700">SHEKHZADA BROTHER'S?</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left text-gray-700">
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="text-green-500 text-xl mr-2">✔</span>
              Custom Printing Available
            </li>
            <li className="flex items-start">
              <span className="text-green-500 text-xl mr-2">✔</span>
              Bulk Order Discounts
            </li>
            <li className="flex items-start">
              <span className="text-green-500 text-xl mr-2">✔</span>
              Best for Garments, Kirana, Wedding Use
            </li>
          </ul>

          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="text-green-500 text-xl mr-2">✔</span>
              Premium Material &amp; Finish
            </li>
            <li className="flex items-start">
              <span className="text-green-500 text-xl mr-2">✔</span>
              Fast Delivery Across Titron &amp; Nearby Areas
            </li>
            <li className="flex items-start">
              <span className="text-green-500 text-xl mr-2">✔</span>
              Trusted Local Manufacturer
            </li>
          </ul>
        </div>
      </motion.div>
 </div>
  );
}

function AboutCompany() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">About Us</h2>
      <p className="text-lg">We are leading suppliers of eco-friendly non-woven bags.</p>
    </div>
  );
}

function ContactCompany() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="text-lg">Email: info@shekhzadabags.com | Phone: +91-9876543210</p>
    </div>
  );
}

export default App;
