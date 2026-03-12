import React from "react";
import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 text-slate-300 py-16 px-6 md:px-12 lg:px-20">
      <div className="w-full">

        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 mb-4 cursor-pointer group"
            >
              <Shield className="text-blue-500" size={22} />

              <h3 className="text-white font-semibold text-lg 
                 transition-colors duration-300 
                 group-hover:text-slate-400">
                Brandly
              </h3>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Connecting brands with influencers for authentic collaborations.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              <li className="hover:text-white transition cursor-pointer">Features</li>
              <li className="hover:text-white transition cursor-pointer">Pricing</li>
              <li className="hover:text-white transition cursor-pointer">Case Studies</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li className="hover:text-white transition cursor-pointer">About Us</li>
              <li className="hover:text-white transition cursor-pointer">Blog</li>
              <li className="hover:text-white transition cursor-pointer">Careers</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              <li className="hover:text-white transition cursor-pointer">Help Center</li>
              <li className="hover:text-white transition cursor-pointer">Contact Us</li>
              <li className="hover:text-white transition cursor-pointer">Privacy Policy</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-10"></div>

        {/* Bottom Section */}
        <div className="text-center text-slate-500 text-sm">
          © 2026 BrandIn. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
