import React, { useState, useEffect } from "react";
import { Menu, X, Home, Ticket, Award, User, HelpCircle, Phone, Bug } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to handle scroll detection for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Reusable NavLink component for mobile menu
  const MobileNavLink = ({ href, icon: Icon, children }) => (
    <li>
      <a href={href} onClick={toggleMenu} className="flex items-center gap-4 p-3 rounded-lg hover:bg-blue-50 transition-colors">
        <Icon className="text-blue-600" size={22} />
        <span className="font-medium text-gray-700 text-base">{children}</span>
      </a>
    </li>
  );

  // Common class for link hover effects based on scroll state
  const linkHoverClass = isScrolled ? 'hover:text-blue-600' : 'hover:text-white/80';

  return (
    <>
      {/* Main Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/90 backdrop-blur-lg shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="#home" className={`text-3xl font-bold transition-colors duration-300 ${isScrolled ? 'text-blue-600' : 'text-white'}`}>
              iFly
            </a>

            {/* Right-aligned container for desktop links and button */}
            <div className="hidden md:flex items-center gap-10">
                {/* Desktop Navigation Links */}
                <ul className={`flex items-center gap-10 font-medium text-base transition-colors duration-300 ${isScrolled ? 'text-gray-700' : 'text-white'}`}>
                  <li><a href="#home" className={`${linkHoverClass} transition-colors`}>Home</a></li>
                  <li><a href="#deals" className={`${linkHoverClass} transition-colors`}>Deals</a></li>
                  <li><a href="#track" className={`${linkHoverClass} transition-colors`}>Track Flight</a></li>
                  <li><a href="#support" className={`${linkHoverClass} transition-colors`}>Support</a></li>
                </ul>

                {/* Desktop Login/Signup Button */}
                <a
                  href="/login"
                  className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
                >
                  Login / Signup
                </a>
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={toggleMenu}
              className={`md:hidden p-2 transition-colors duration-300 ${isScrolled ? 'text-gray-700 hover:text-blue-500' : 'text-white hover:text-white/80'}`}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out z-[100]`}
      >
        <div className="flex justify-between items-center px-5 h-20 border-b">
          <h1 className="text-3xl font-bold text-blue-600">iFly</h1>
          <button onClick={toggleMenu} className="p-2 text-gray-700 hover:text-blue-500" aria-label="Close menu">
            <X size={28} />
          </button>
        </div>

        <ul className="flex flex-col gap-2 p-5">
          <MobileNavLink href="#home" icon={Home}>Home</MobileNavLink>
          <MobileNavLink href="#deals" icon={Ticket}>Deals & Offers</MobileNavLink>
          <MobileNavLink href="#membership" icon={Award}>Memberships</MobileNavLink>
          <MobileNavLink href="/login" icon={User}>Login / Signup</MobileNavLink>
          
          <hr className="my-4" />
          
          <MobileNavLink href="#help" icon={HelpCircle}>Help Center</MobileNavLink>
          <MobileNavLink href="#contact" icon={Phone}>Contact Us</MobileNavLink>
          <MobileNavLink href="#report-bug" icon={Bug}>Report a Bug</MobileNavLink>
        </ul>
      </div>

      {/* Overlay for Mobile Menu */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 z-[90] md:hidden"
          onClick={toggleMenu}
        ></div>
      )}
    </>
  );
};

export default Navbar;
