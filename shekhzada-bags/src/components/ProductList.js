// src/components/ProductList.js
import React from "react";
// src/components/ProductList.js
import { products } from "../data/products"; // ✅ Correct

function ProductList({ addToCart }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border rounded-xl shadow-md p-4 hover:shadow-xl transition bg-white"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-contain mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
          <p className="text-gray-600">₹{product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-3 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
