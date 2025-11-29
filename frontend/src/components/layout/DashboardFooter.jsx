import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const DashboardFooter = () => {
  const quickLinks = [
    { name: 'Carbon Calculator', path: '/calculator' },
    { name: 'Offset Projects', path: '/offset' },
    { name: 'Advisory Services', path: '/advisory' },
    { name: 'FAQ', path: '/faq' }
  ];

  const resources = [
    { name: 'Documentation', path: '/docs' },
    { name: 'API Access', path: '/api' },
    { name: 'Support Center', path: '/support' },
    { name: 'Status', path: '/status' }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-dark-200 border-t border-primary-800 mt-20"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="flex items-center space-x-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 bg-gradient-to-r from-primary-600 to-green-500 rounded-xl flex items-center justify-center"
              >
                <span className="text-white font-bold text-lg">CZ</span>
              </motion.div>
              <div>
                <span className="text-white font-bold text-2xl">CarbonZero</span>
                <div className="text-primary-400 text-sm">Dashboard Portal</div>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Your comprehensive carbon management platform. Track, offset, and certify your environmental impact with blockchain-verified transparency.
            </p>
            
            {/* Stats */}
            <div className="flex space-x-6 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-400">12.5K</div>
                <div className="text-gray-400">Credits</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-400">24</div>
                <div className="text-gray-400">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-400">15</div>
                <div className="text-gray-400">Certificates</div>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-primary-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-white font-semibold mb-4 text-lg">Resources</h3>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-primary-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-dark-300 mt-8 pt-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2024 CarbonZero Dashboard. All rights reserved. Secure • Transparent • Verified
            </p>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link to="/privacy-policy" className="text-gray-400 hover:text-primary-400 transition-colors">
                Privacy
              </Link>
              <Link to="/terms-of-service" className="text-gray-400 hover:text-primary-400 transition-colors">
                Terms
              </Link>
              <Link to="/cookie-policy" className="text-gray-400 hover:text-primary-400 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default DashboardFooter;