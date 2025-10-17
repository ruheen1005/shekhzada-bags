import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaInstagram, FaFacebook } from "react-icons/fa";


function ContactIntro() {
  return (
    <div className="text-center py-10 px-6">
      <h2 className="text-3xl font-bold text-purple-700 mb-4">
        Get in Touch with Us
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
        Have questions, bulk order inquiries, or want to customize your 
        <span className="font-semibold text-purple-600"> non-woven bags</span>?  
        We’re just a message away. Connect with Shekhzada Brother’s today and 
        let’s create something eco-friendly together! Reach out to us
        through any of the platforms below!
        </p>
        
        {/* WhatsApp */}
        <div className="flex items-center justify-center space-x-3">
        <a
          href="https://wa.me/9389929246"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-4 text-green-600 hover:text-green-700"
        >
          <FaWhatsapp size={24} />
          <span className="font-medium">WhatsApp: 9389929246</span>
        </a>
        </div>

        {/* Call */}
        <div className="flex items-center justify-center space-x-3">
        <a
          href="tel:7078794358"
          className="flex items-center space-x-4 text-blue-600 hover:text-blue-700"
        >
          <FaPhoneAlt size={24} />
          <span className="font-medium">Call: 7078794358</span>
        </a>
        </div>

        {/* Address */}
        <div className="flex items-center justify-center space-x-3">
        <div className="flex items-center space-x-4 text-gray-700">
          <FaMapMarkerAlt size={24} />
          <span className="font-medium">
            Near Kaziyan Masjid, Teetron, Saharanpur
          </span>
        </div>
        </div>

        {/* Email */}
        <div className="flex items-center justify-center space-x-3">
        <a
          href="mailto:shekhzadabrotherscompany@gmail.com"
          className="flex items-center space-x-4 text-red-600 hover:text-red-700"
        >
          <FaEnvelope size={24} />
          <span className="font-medium">shekhzadabrotherscompany@gmail.com</span>
        </a>
        </div>

        {/* Instagram */}
        <div className="flex items-center justify-center space-x-3">
        <a
          href="https://instagram.com/shekhzadabrothers46"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-4 text-pink-600 hover:text-pink-700"
        >
          <FaInstagram size={24} />
          <span className="font-medium">@shekhzadabrothers46</span>
        </a>
      </div>
        {/*Facebook*/}
        <div className="flex items-center justify-center space-x-3">
        <a
          href="https://facebook.com/shekhzadabrothers"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-4 text-blue-600 hover:text-pink-700"
        >
          <FaFacebook size={24} />
          <span className="font-medium">@shekhzadabrothers</span>
        </a>
      </div>
    </div>
    
  );
}

export default ContactIntro;
    
