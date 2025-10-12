import React, { useState } from "react";
import emailjs from "emailjs-com";

const Checkout = ({ cart }) => {
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "cod",
  });

  const deliveryCharge = 50; // fixed delivery charge

  // Calculate subtotal & total
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = subtotal + deliveryCharge;

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Cart & form validation
    if (!cart || cart.length === 0) {
      alert("⚠️ Your cart is empty!");
      return;
    }
    if (!customer.name || !customer.phone || !customer.address) {
      alert("⚠️ Please fill all the fields!");
      return;
    }

    // Prepare order items string (HTML line breaks)
    const orderItemsString = cart
      .map((item) => `${item.name} x ${item.qty} = ₹${item.price * item.qty}`)
      .join("<br>");

    // Send email via EmailJS
    emailjs
      .send(
        "service_nw9hynb",   // 🔹 Replace with your Service ID
        "template_qmf75ps",  // 🔹 Replace with your Template ID
        {
          customer_name: customer.name,
          customer_phone: customer.phone,
          customer_address: customer.address,
          payment_method: customer.paymentMethod,
          order_total: total,
          order_items: orderItemsString,
        },
        "p81ccg5DscV7aFKag"    // 🔹 Replace with your Public Key
      )
      .then(
        (response) => {
          console.log("✅ Email sent!", response.status, response.text);
          alert(
            `✅ Order placed successfully!\n\nName: ${customer.name}\nPhone: ${customer.phone}\nTotal: ₹${total}\nPayment: ${customer.paymentMethod}\n\n(Email sent successfully!)`
          );

          // Reset form after success
          setCustomer({
            name: "",
            phone: "",
            address: "",
            paymentMethod: "cod",
          });
        },
        (err) => {
          console.error("❌ Email send failed:", err);
          alert(
            `⚠️ Order placed but email not sent!\n\nName: ${customer.name}\nPhone: ${customer.phone}\nTotal: ₹${total}\nPayment: ${customer.paymentMethod}`
          );
        }
      );
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50 p-6">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Checkout</h2>

        {/* Order Summary */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">Order Summary</h3>
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b py-2"
            >
              <p>{item.name} x {item.qty}</p>
              <p>₹{item.price * item.qty}</p>
            </div>
          ))}
          <div className="flex justify-between mt-2">
            <p>Subtotal:</p>
            <p>₹{subtotal}</p>
          </div>
          <div className="flex justify-between">
            <p>Delivery Charge:</p>
            <p>₹{deliveryCharge}</p>
          </div>
          <div className="flex justify-between font-bold text-lg">
            <p>Total:</p>
            <p>₹{total}</p>
          </div>
        </div>

        {/* Customer Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={customer.name}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={customer.phone}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg"
            required
          />
          <textarea
            name="address"
            placeholder="Delivery Address with Pincode"
            value={customer.address}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg"
            required
          ></textarea>

          {/* Payment Method - COD Only */}
          <div className="flex items-center space-x-4">
            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={customer.paymentMethod === "cod"}
                onChange={handleChange}
              />{" "}
              Cash on Delivery
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-2 rounded-lg hover:bg-green-700"
          >
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
