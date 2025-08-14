import { FaInstagram, FaXTwitter, FaFacebook, FaYoutube, FaWhatsapp, FaEnvelope, FaCommentDots } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#593f02] text-white pt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* QR Code Section */}
        <div>
          <h4 className="font-semibold mb-4">Download the GoldGlam App Now</h4>
          <center>
          <img src="https://tse1.mm.bing.net/th/id/OIP.c4iSOajA_Ud9Y20agIKlyQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" alt="QR Code" className="w-32 h-32 mb-4" />
          </center>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="font-semibold mb-4">Useful Links</h4>
          <ul className="space-y-2 text-sm">
            {["Delivery Information", "International Shipping", "Payment Options", "Track your Order", "Returns", "Find a Store"].map((item, i) => (
              <li key={i}>
                <a href="/contact" className="hover:text-[#f0c060] transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Information */}
        <div>
          <h4 className="font-semibold mb-4">Information</h4>
          <ul className="space-y-2 text-sm">
            {["Blog", "Offers & Contest Details", "Help & FAQs", "About GoldGlam"].map((item, i) => (
              <li key={i}>
                <a href="/about" className="hover:text-[#f0c060] transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p className="text-sm">1800-xxx-xxx</p>
          <h4 className="font-semibold mt-4 mb-2">Chat With Us</h4>
          <p className="text-sm mb-3">+91 xxxxx xxxxx</p>
          <div className="flex gap-4 text-lg">
            <a href="/" className="hover:text-[#f0c060]"><FaWhatsapp /></a>
            <a href="/" className="hover:text-[#f0c060]"><FaEnvelope /></a>
            <a href="/" className="hover:text-[#f0c060]"><FaCommentDots /></a>
          </div>
        </div>
      </div>

     
      {/* Bottom Centered */}
      <div className="max-w-7xl mx-auto px-6 mt-6 border-t border-gray-600 py-4 text-center text-xs text-gray-300">
        © {new Date().getFullYear()} GoldGlam. All Rights Reserved. 
      </div>
    </footer>
  );
}
