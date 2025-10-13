import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';

const AuthLayout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-900">
      {/* Header */}
      <header className="py-4 px-6 border-b border-neutral-800">
        <div className="container mx-auto">
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center space-x-2 focus:outline-none"
            >
              <img src={logo} alt="VirtualR Logo" className="h-8 w-8" />
              <span className="text-white text-xl font-semibold">VirtualR</span>
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 rounded-md shadow-lg bg-neutral-800 ring-1 ring-black ring-opacity-5 z-50">
                <div className="py-1" role="menu" aria-orientation="vertical">
                  <Link
                    to="/"
                    className="block px-4 py-2 text-sm text-white hover:bg-neutral-700"
                    role="menuitem"
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className="block px-4 py-2 text-sm text-white hover:bg-neutral-700"
                    role="menuitem"
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    className="block px-4 py-2 text-sm text-white hover:bg-neutral-700"
                    role="menuitem"
                  >
                    Contact
                  </Link>
                  <div className="border-t border-neutral-700"></div>
                  <Link
                    to="/signin"
                    className="block px-4 py-2 text-sm text-white hover:bg-neutral-700"
                    role="menuitem"
                  >
                    Sign In
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-neutral-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center space-y-4">
            {/* Footer Logo */}
            <div className="flex items-center space-x-2">
              <img src={logo} alt="VirtualR Logo" className="h-6 w-6" />
              <span className="text-white text-lg font-semibold">VirtualR</span>
            </div>
            
            {/* Footer Links */}
            <div className="flex space-x-6">
              <Link to="/terms" className="text-neutral-400 hover:text-white text-sm">
                Terms
              </Link>
              <Link to="/privacy" className="text-neutral-400 hover:text-white text-sm">
                Privacy
              </Link>
              <Link to="/contact" className="text-neutral-400 hover:text-white text-sm">
                Contact
              </Link>
            </div>

            {/* Copyright */}
            <div className="text-center">
              <p className="text-neutral-500 text-sm">
                © {new Date().getFullYear()} VirtualR. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AuthLayout;
