import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, openCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 object-contain mx-auto"
      />
      <h3 className="mt-3 text-lg font-semibold text-gray-800">{product.name}</h3>
      <p className="text-gray-600 mt-1">₹{product.price}</p>

      <div className="mt-auto flex gap-2">
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full rounded-lg bg-purple-600 text-white py-2 font-medium hover:bg-purple-700 transition"
        >
          Add to Cart
        </button>
        <button
          onClick={openCart}
          className="mt-3 px-3 rounded-lg border border-purple-600 text-purple-700 font-medium hover:bg-purple-50"
        >
          🛒
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
