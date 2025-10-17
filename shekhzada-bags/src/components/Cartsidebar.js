import React from "react";
import { useNavigate } from "react-router-dom";

const CartSidebar = ({
  cartItems,
  removeFromCart,
  increaseQty,
  decreaseQty,
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();

  // ✅ Cart total calculate
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div
      className={`fixed top-0 right-0 w-80 h-full bg-white shadow-lg p-4 transform transition-transform z-50 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>

      {/* ❌ Close Button */}
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-600 hover:text-black"
      >
        ✕
      </button>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4 overflow-y-auto max-h-[70vh] pr-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">
                    ₹{item.price} {item.unit}   {/* ✅ Unit added here */}
                  </p>
                  <div className="flex items-center mt-1">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span className="px-3">{item.qty}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-2 py-1 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold">
                    ₹{item.price * item.qty}   {/* ✅ Total price calculation */}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ✅ Cart Total */}
          <div className="mt-4 border-t pt-4">
            <p className="font-bold text-lg">
              Total: <span className="text-purple-700">₹{totalPrice}</span>
            </p>

            {/* ✅ Checkout Button */}
            <button
              onClick={() => {
                onClose(); // sidebar close
                navigate("/checkout"); // checkout page pe le jao
              }}
              className="w-full bg-purple-600 text-white py-2 rounded-lg mt-4 hover:bg-purple-800"
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartSidebar;
