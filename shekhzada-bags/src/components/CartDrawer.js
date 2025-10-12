import React from "react";
import { useCart } from "../context/CartContext";

const CartDrawer = () => {
  const { cart, removeFromCart, increaseQty, decreaseQty, total, isCartOpen, closeCart } = useCart();

  return (
    <>
      {/* Background overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300
        ${isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 h-full w-96 max-w-[90vw] bg-white z-50 shadow-2xl
        flex flex-col transform transition-transform duration-300
        ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-2xl font-bold text-purple-600">Your Cart</h2>
          <button
            onClick={closeCart}
            className="w-8 h-8 grid place-items-center rounded-full text-purple-600 hover:bg-purple-50"
          >
            ✖
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty 🛒</p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-purple-50/60 p-3 rounded-xl"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-contain bg-white rounded-lg border"
                  />
                )}
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 leading-tight">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-600">₹{item.price}</p>

                  {/* Qty control */}
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => decreaseQty(item)}
                      className="px-2 py-1 bg-purple-200 rounded hover:bg-purple-300"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 bg-white border rounded">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => increaseQty(item)}
                      className="px-2 py-1 bg-purple-200 rounded hover:bg-purple-300"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item)}
                  className="text-sm text-red-600 px-2 py-1 rounded-lg border border-red-200 hover:bg-red-50"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-white">
          <div className="flex items-center justify-between font-bold text-lg mb-3">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <button className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700">
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
};

export default CartDrawer;
