// src/components/Navbar.js
import React from "react";

const Navbar = ({ cartCount = 0, onCartClick = () => {} }) => {
  return (
    <nav className="flex flex-wrap items-center justify-between bg-purple-700 text-white px-4 py-3 shadow-md">
      {/* Left: Brand */}
      <div className="flex items-center space-x-3">
        <h1 className="text-xl font-bold">Shekhzada Bags</h1>
      </div>

      {/* Center: Links (flex-wrap makes them wrap on small screens) */}
      <div className="w-full md:w-auto flex justify-center mt-3 md:mt-0">
        <ul className="flex flex-wrap gap-4 text-sm md:text-base items-center justify-center">
          <li><a href="/" className="hover:opacity-90">Home</a></li>
          <li><a href="/products" className="hover:opacity-90">Products</a></li>
          <li><a href="/about" className="hover:opacity-90">About Us</a></li>
          <li><a href="/contact" className="hover:opacity-90">Contact</a></li>
        </ul>
      </div>

      {/* Right: Cart */}
      <div className="flex items-center space-x-3 mt-3 md:mt-0">
        <button
          onClick={onCartClick}
          className="relative bg-white text-purple-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
          aria-label="Open cart"
        >
          🛒 Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
