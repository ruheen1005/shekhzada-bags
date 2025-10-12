import React from "react";
import { products } from "../data/products";

const Products = ({ cart, setCart }) => {
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">Our Products</h2>
      <p className="text-lg mb-6">Explore our wide range of non-woven bags for shopping and more.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item) => {
          console.log(item.name, item.unit, item.image); // ✅ Debug

          return (
            <div
              key={item.id}
              className="border p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-cover rounded mb-2"
              />
              <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
              <p className="text-green-700 font-bold">
                Price: ₹{item.price} {item.unit}
              </p>
              <button
                onClick={() => addToCart(item)}
                className="mt-2 w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
