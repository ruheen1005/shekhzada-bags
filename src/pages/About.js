import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <div className="py-12 px-6 bg-gray-50 text-center">
      {/* Heading */}
      <motion.h2
        className="text-3xl font-bold text-purple-700 mb-6"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        About Us
      </motion.h2>

      {/* Introduction */}
      <motion.p
        className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <span className="font-semibold text-purple-600">
          Shekhzada Brothers
        </span>{" "}
        is a trusted name in eco-friendly packaging solutions. We specialize in
        manufacturing high-quality{" "}
        <span className="font-semibold text-purple-600">non-woven bags</span>{" "}
        that are strong, reusable, and stylish. With a focus on sustainability,
        we provide bags suitable for{" "}
        <span className="font-semibold">showrooms, garments, groceries, weddings, and events</span>.
      </motion.p>
      {/* Mission & Vision Section */}
      <motion.div className="bg-white p-8 rounded-2xl shadow-md max-w-4xl mx-auto mb-8"
      initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
  <h3 className="text-2xl font-bold text-purple-700 mb-4">Mission & Vision</h3>
  <p className="text-gray-700 leading-relaxed mb-4">
    Our <span className="font-semibold text-purple-600">mission</span> is to promote 
    eco-friendly solutions by delivering premium quality, reusable, and stylish 
    non-woven bags. We aim to replace harmful plastic bags with durable alternatives 
    for a sustainable future.
  </p>
  <p className="text-gray-700 leading-relaxed">
    Our <span className="font-semibold text-purple-600">vision</span> is to expand 
    Shekhzada Brothers as a trusted brand across India, providing innovative, 
    customized, and affordable bag solutions for businesses, events, and households.
  </p>
</motion.div>


      {/* Product Highlights */}
      <motion.div
        className="bg-white shadow-md rounded-2xl max-w-3xl mx-auto p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <h3 className="text-2xl font-semibold text-purple-700 mb-4">
          Our Product Highlights
        </h3>
        <ul className="text-gray-700 text-left space-y-2 list-disc list-inside">
          <li>🛍️ W-Cut, U-Cut & D-Cut Bags – Durable & eco-friendly.</li>
          <li>🎁 Perfect for weddings, parties & special events.</li>
          <li>🏬 Widely used in showrooms, garments & grocery stores.</li>
          <li>🖨️ Custom printing available with your brand name/logo.</li>
          <li>📦 Bulk orders available at affordable prices.</li>
        </ul>
      </motion.div>
      {/* Call to Action Section */}
      <div className="mt-10 text-center">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">
       Ready to Order with <span className="text-purple-700">Shekhzada Brother's?</span>
      </h3>
      <p className="text-gray-600 mb-6">
      Explore our premium collection of non-woven bags and place your bulk orders today.
      </p>
      <a
      href="/products"
      className="bg-purple-600 hover:bg-purple-800 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition duration-300"
      >
      View Our Products
      </a>
     </div>
     {/* Team Section */}
<section className="p-6 text-center bg-gray-50">
  <h2 className="text-3xl font-bold mb-6">Our Team</h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {/* Person 1 */}
    <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
      <h3 className="text-xl font-semibold">Sayyad Hamza</h3>
      <p className="text-gray-600">Business Owner</p>
    </div>

    {/* Person 2 */}
    <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
      <h3 className="text-xl font-semibold">Shekhzada Nabeel</h3>
      <p className="text-gray-600">Business Manager</p>
    </div>

    {/* Person 3 */}
    <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
      <h3 className="text-xl font-semibold">Sayyad Kafeel</h3>
      <p className="text-gray-600">Marketing Head</p>
    </div>
  </div>
</section>

{/* WhatsApp Contact Button */}
    <div className="mt-10 text-center">
    <h3 className="text-2xl font-bold text-gray-800 mb-4">
    Have Questions? <span className="text-green-600">Chat with Us!</span>
    </h3>
    <p className="text-gray-600 mb-6">
    Click the button below to connect with us instantly on WhatsApp.
    </p>
    <a
    href="https://wa.me/919389929246"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition duration-300"
    >
    <svg
      className="w-6 h-6 mr-2"
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.52 3.48A11.89 11.89 0 0 0 12 0C5.37 0 .01 5.37.01 12c0 2.12.55 4.18 1.61 6.01L0 24l6.19-1.62A11.93 11.93 0 0 0 12 24c6.63 0 12-5.37 12-12a11.9 11.9 0 0 0-3.48-8.52ZM12 22.07c-1.94 0-3.84-.52-5.5-1.5l-.39-.23-3.68.97.99-3.59-.25-.37A9.94 9.94 0 0 1 2.06 12c0-5.47 4.46-9.93 9.94-9.93 2.65 0 5.14 1.04 7.02 2.92a9.9 9.9 0 0 1 2.91 7.01c0 5.48-4.46 9.94-9.93 9.94Zm5.41-7.53c-.29-.14-1.72-.85-1.99-.94-.27-.1-.46-.14-.65.14-.2.29-.75.94-.92 1.13-.17.19-.34.21-.63.07-.29-.14-1.22-.45-2.33-1.43-.86-.77-1.43-1.72-1.6-2.01-.17-.29-.02-.45.13-.59.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.65-1.56-.89-2.14-.23-.56-.47-.48-.65-.48h-.55c-.19 0-.5.07-.77.36-.26.29-1 1-1 2.43 0 1.43 1.03 2.82 1.18 3.01.14.19 2.03 3.1 4.93 4.35.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.55-.08 1.72-.7 1.97-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.34Z" />
    </svg>
    Chat on WhatsApp
    </a>
   </div>

    </div>
  );
}

export default About;
