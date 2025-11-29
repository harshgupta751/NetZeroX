import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AuthNavbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-transparent z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              className="w-10 h-10 bg-gradient-to-r from-primary-600 to-green-500 rounded-xl flex items-center justify-center"
            >
              <span className="text-white font-bold text-sm">CZ</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-white font-bold text-xl">CarbonZero</span>
              <div className="text-xs text-primary-400">Marketplace 2.0</div>
            </motion.div>
          </Link>

          {/* Auth Navigation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-4"
          >
            <span className="text-gray-400 text-sm">New to CarbonZero?</span>
            <Link
              to="/"
              className="px-4 py-2 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-all duration-300"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>
    </nav>
  );
};

export default AuthNavbar;