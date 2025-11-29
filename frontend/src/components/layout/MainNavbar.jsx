import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

const MainNavbar = ({ activeSection, onSectionClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { id: 'home', name: 'Home', icon: '🏠' },
    { id: 'about', name: 'About', icon: 'ℹ️' },
    { id: 'offset', name: 'Offset', icon: '🌿' },
    { id: 'advisory', name: 'Advisory', icon: '💡' },
    { id: 'faq', name: 'FAQ', icon: '❓' },
    { id: 'calculator', name: 'Calculator', icon: '🧮' },
    { id: 'contact', name: 'Contact', icon: '📞' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const handleNavClick = (itemId) => {
    if (itemId === 'dashboard') {
      navigate('/dashboard');
    } else {
      onSectionClick(itemId);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-dark-100/90 backdrop-blur-md z-50 border-b border-primary-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-10 h-10 bg-gradient-to-r from-primary-600 to-green-500 rounded-xl flex items-center justify-center"
              >
                <span className="text-white font-bold text-sm">CZ</span>
              </motion.div>
              <div>
                <span className="text-white font-bold text-xl">CarbonZero</span>
                <div className="text-xs text-primary-400">Marketplace 2.0</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-primary-600 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-dark-300'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </button>
              ))}
              
              {/* Dashboard Link */}
              <button
                onClick={() => handleNavClick('dashboard')}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 text-gray-300 hover:text-white hover:bg-dark-300"
              >
                <span>📊</span>
                <span>Dashboard</span>
              </button>
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="hidden md:flex items-center space-x-3 bg-dark-300 px-4 py-2 rounded-xl"
              >
                <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div className="text-sm">
                  <div className="text-white font-medium">{user?.name}</div>
                  <div className="text-primary-400 text-xs">Carbon Neutral</div>
                </div>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors"
              >
                Logout
              </motion.button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-dark-300 hover:bg-dark-400 transition-colors"
              >
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <div className={`h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                  <div className={`h-0.5 bg-white transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                  <div className={`h-0.5 bg-white transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 bg-dark-200 border-b border-primary-800 lg:hidden z-40 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="grid grid-cols-2 gap-2">
                {[...navItems, { id: 'dashboard', name: 'Dashboard', icon: '📊' }].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center space-x-2 p-3 rounded-xl transition-all ${
                      activeSection === item.id
                        ? 'bg-primary-600 text-white'
                        : 'bg-dark-300 text-gray-300 hover:text-white'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                  </button>
                ))}
              </div>
              
              {/* User Info Mobile */}
              <div className="mt-4 p-4 bg-dark-300 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{user?.name}</div>
                    <div className="text-primary-400 text-sm">{user?.email}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MainNavbar;