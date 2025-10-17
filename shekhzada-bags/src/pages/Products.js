import React from "react";

const Products = () => {
  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">Our Products</h2>
      <p className="text-lg">Explore our wide range of non-woven bags for shopping and more.</p>
    </div>
  );
};

export default Products;
// src/data/products.js

// ✅ Centralized product data
export const products = [
  { id: 1, name: "D-cut Bags", price: 200, unit: "per kg" },
  { id: 2, name: "W-cut Bags", price: 200, unit: "per kg" },
  { id: 3, name: "Thankyou bags", price: 250, unit: "per kg" },
  { id: 4, name: "Printed bags", price: 270, unit: "per kg" },
  { id: 5, name: "Gusseted Carry Bag", price: 10, unit: "per piece" },
  { id: 6, name: "Our Wedding Collection", price: 10, unit: "per piece" },
  // ✅ Add more products here
];

