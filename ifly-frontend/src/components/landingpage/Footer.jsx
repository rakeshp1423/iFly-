import React from 'react';
import { Plane, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

// --- MAIN COMPONENT ---
const Footer = () => {
  // Reusable component for footer links
  const FooterLink = ({ href, children }) => (
    <li>
      <a href={href} className="text-gray-400 hover:text-white transition-colors duration-300">
        {children}
      </a>
    </li>
  );

  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: About iFly */}
          <div className="md:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center space-x-2 mb-4">
              <Plane className="h-7 w-7 text-blue-500" />
              <span className="text-2xl font-bold">iFly</span>
            </a>
            <p className="text-gray-400 pr-4">
              iFly is your trusted partner for seamless flight booking. We're dedicated to providing the best fares, real-time tracking, and a world-class travel experience.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 tracking-wider">Company</h4>
            <ul className="space-y-3">
              <FooterLink href="#about">About Us</FooterLink>
              <FooterLink href="#deals">Deals & Offers</FooterLink>
              <FooterLink href="#partners">Airline Partners</FooterLink>
              <FooterLink href="#reviews">Reviews</FooterLink>
            </ul>
          </div>

          {/* Column 3: Support Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 tracking-wider">Support</h4>
            <ul className="space-y-3">
              <FooterLink href="#contact">Contact Us</FooterLink>
              <FooterLink href="#faq">FAQ</FooterLink>
              <FooterLink href="#privacy">Privacy Policy</FooterLink>
              <FooterLink href="#terms">Terms of Service</FooterLink>
            </ul>
          </div>

          {/* Column 4: Social Media */}
          <div>
             <h4 className="text-lg font-semibold mb-4 tracking-wider">Follow Us</h4>
             <p className="text-gray-400 mb-4">Stay updated with our latest news and offers.</p>
             <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors"><Facebook size={22} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors"><Twitter size={22} /></a>
                <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors"><Instagram size={22} /></a>
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors"><Linkedin size={22} /></a>
             </div>
          </div>

        </div>

        {/* Bottom Divider and Copyright */}
        <div className="mt-10 border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} iFly. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-4 sm:mt-0">
            Designed with care for the modern traveler.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
