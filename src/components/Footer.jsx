import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div className="flex flex-col items-start space-y-4">
          <h2 className="text-2xl font-bold text-white">BrandName</h2>
          <p className="text-gray-400">
            Building modern, responsive web apps with React and Tailwind CSS.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-500 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-blue-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-pink-500 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-700 transition"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-2">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/profile" className="hover:text-white transition">Profile</Link>
          <Link to="/new" className="hover:text-white transition">New</Link>
          <Link to="/contact" className="hover:text-white transition">Contact</Link>
        </div>

        {/* Newsletter / Contact */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">Subscribe</h3>
          <p className="text-gray-400">Get updates and latest news.</p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-lg focus:outline-none text-gray-900"
            />
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} BrandName. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
