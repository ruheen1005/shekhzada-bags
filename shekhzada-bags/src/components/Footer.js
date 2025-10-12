import React from "react";
import { FaPhone, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-purple-700 text-white py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Address */}
        <div className="flex items-center mb-4 md:mb-0">
          <FaMapMarkerAlt className="mr-2" />
          <p>Near Kaziyan Masjid, Titron, Saharanpur</p>
        </div>

        {/* Phone */}
        <div className="flex items-center mb-4 md:mb-0">
          <FaPhone className="mr-2" />
          <p>+917078794358</p>
        </div>

        {/* WhatsApp */}
        <div className="flex items-center">
          <FaWhatsapp className="mr-2" />
          <p>+919389929246</p>
        </div>
      </div>

      <div className="text-center mt-4 text-sm">
        © {new Date().getFullYear()} Shekhzada Brother’s. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
