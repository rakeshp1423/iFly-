import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Bell, HelpCircle, User, LogOut, LifeBuoy, Settings, CreditCard, ChevronDown, Menu, X } from 'lucide-react';

// --- Reusable Dropdown Component for Desktop ---
const Dropdown = ({ trigger, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.dropdown-container')) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <div className="relative dropdown-container">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2">
        {trigger}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border z-50 overflow-hidden"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


// --- MAIN NAVBAR COMPONENT ---
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const mobileMenuVariants = {
    hidden: { x: '100%' },
    visible: { x: 0 },
  };
  
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <>
      <nav className="bg-white shadow-md px-6 py-4 fixed top-0 left-0 w-full z-40">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center">
          {/* Left Side: Logo */}
          <a href="/homemain" className="flex items-center gap-2 font-bold text-2xl text-blue-600">
            <Plane size={28} />
            <span>iFly</span>
          </a>

          {/* Right Side (Desktop): Links, Icons & Dropdowns */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex gap-8 text-gray-600 font-medium text-base">
              <a href="/homemain" className="hover:text-blue-600 transition-colors">Home</a>
              <a href="#book" className="hover:text-blue-600 transition-colors">Book a Flight</a>
              <a href="#bookings" className="hover:text-blue-600 transition-colors">My Bookings</a>
              <a href="#status" className="hover:text-blue-600 transition-colors">Flight Status</a>
              <a href="#deals" className="hover:text-blue-600 transition-colors">Deals & Offers</a>
            </div>

            {/* Divider */}
            <div className="h-6 w-px bg-gray-200"></div>

            <div className="flex items-center gap-6">
              <Dropdown
                trigger={<Bell className="text-gray-600 hover:text-blue-600 transition-colors" size={22} />}
              >
                <div className="p-3 font-semibold text-gray-800 border-b">Notifications</div>
                <div className="p-4 text-center text-gray-500 text-sm">You have no new notifications.</div>
              </Dropdown>

              <Dropdown
                trigger={<HelpCircle className="text-gray-600 hover:text-blue-600 transition-colors" size={22} />}
              >
                 <a href="#faq" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100"><LifeBuoy size={18} /> FAQs & Support</a>
                 <a href="#contact" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100">Contact Us</a>
              </Dropdown>

              <Dropdown
                trigger={
                  <div className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
                    <User size={22} />
                    <span className="font-medium">My Account</span>
                    <ChevronDown size={16} />
                  </div>
                }
              >
                <div className="px-4 py-3 border-b">
                    <p className="font-semibold text-gray-800">John Doe</p>
                    <p className="text-sm text-gray-500">john.doe@example.com</p>
                </div>
                <a href="#profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100"><Settings size={18} /> Profile</a>
                <a href="#payments" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100"><CreditCard size={18} /> Payment Methods</a>
                <div className="border-t mt-1 py-1">
                  <a href="#logout" className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"><LogOut size={18} /> Logout</a>
                </div>
              </Dropdown>
            </div>
          </div>

          {/* Hamburger Menu Button (Mobile) */}
          <div className="lg:hidden">
            <button onClick={() => setIsMobileMenuOpen(true)} className="text-gray-600 hover:text-blue-600">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 z-50"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="flex justify-between items-center p-5 border-b">
                <h2 className="font-bold text-xl text-blue-600">Menu</h2>
                <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
              </div>
              <div className="p-5">
                <ul className="space-y-2">
                  <li><a href="/homemain" className="block p-3 font-medium text-gray-700 rounded-md hover:bg-gray-100">Home</a></li>
                  <li><a href="#book" className="block p-3 font-medium text-gray-700 rounded-md hover:bg-gray-100">Book a Flight</a></li>
                  <li><a href="#bookings" className="block p-3 font-medium text-gray-700 rounded-md hover:bg-gray-100">My Bookings</a></li>
                  <li><a href="#status" className="block p-3 font-medium text-gray-700 rounded-md hover:bg-gray-100">Flight Status</a></li>
                  <li><a href="#deals" className="block p-3 font-medium text-gray-700 rounded-md hover:bg-gray-100">Deals & Offers</a></li>
                </ul>
                <hr className="my-4" />
                <ul className="space-y-2">
                   <li><a href="#profile" className="flex items-center gap-3 p-3 font-medium text-gray-700 rounded-md hover:bg-gray-100"><User size={20} /> My Account</a></li>
                   <li><a href="#support" className="flex items-center gap-3 p-3 font-medium text-gray-700 rounded-md hover:bg-gray-100"><HelpCircle size={20} /> Help & Support</a></li>
                   <li><a href="#logout" className="flex items-center gap-3 p-3 font-medium text-red-600 rounded-md hover:bg-red-50"><LogOut size={20} /> Logout</a></li>
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
