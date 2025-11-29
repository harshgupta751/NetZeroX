import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'Carbon Calculator', path: '/calculator' },
        { name: 'Offset Projects', path: '/offset' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Advisory Services', path: '/advisory' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '/about' },
        { name: 'Our Mission', path: '/about' },
        { name: 'Team', path: '/about' },
        { name: 'Careers', path: '/careers' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'FAQ', path: '/faq' },
        { name: 'Blog', path: '/blog' },
        { name: 'Case Studies', path: '/case-studies' },
        { name: 'Documentation', path: '/docs' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Contact Us', path: '/contact' },
        { name: 'Help Center', path: '/help' },
        { name: 'Status', path: '/status' },
        { name: 'API', path: '/api' }
      ]
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'GitHub', icon: '💻', url: '#' },
    { name: 'Discord', icon: '💬', url: '#' }
  ];

  const stats = [
    { value: '1.2M', label: 'Tonnes CO₂ Offset' },
    { value: '500+', label: 'Active Projects' },
    { value: '150+', label: 'Corporate Partners' },
    { value: '95%', label: 'Satisfaction Rate' }
  ];

  return (
    <footer className="bg-dark-200 border-t border-primary-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-b border-primary-800"
        >
          <div className="container mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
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
                  <div className="text-primary-400 text-sm">Marketplace 2.0</div>
                </div>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Transforming corporate sustainability with blockchain-verified carbon credits. 
                Join us in creating a carbon-neutral future through transparent, impactful offsetting.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 bg-dark-300 rounded-lg flex items-center justify-center text-gray-400 hover:text-primary-400 hover:bg-primary-900/30 transition-all duration-300"
                  >
                    <span className="text-lg">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-white font-semibold mb-4 text-lg">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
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
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-primary-800"
        >
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left">
                <h3 className="text-white font-semibold text-xl mb-2">
                  Stay Updated
                </h3>
                <p className="text-gray-400">
                  Get the latest news on carbon markets and sustainability trends.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-500 flex-1 min-w-64"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-800">
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-gray-400 text-sm text-center md:text-left"
              >
                © 2024 CarbonZero. All rights reserved. Making the planet greener, one credit at a time. 🌍
              </motion.p>
              
              {/* <div className="flex items-center space-x-6 text-sm">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.05, color: "#22c55e" }}
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Privacy Policy
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.05, color: "#22c55e" }}
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Terms of Service
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.05, color: "#22c55e" }}
                  className="text-gray-400 hover:text-primary-400 transition-colors"
                >
                  Cookie Policy
                </motion.a>
              </div> */}
<div className="flex items-center space-x-6 text-sm">
  <Link to="/privacy-policy" className="text-gray-400 hover:text-primary-400 transition-colors">
    Privacy Policy
  </Link>
  <Link to="/terms-of-service" className="text-gray-400 hover:text-primary-400 transition-colors">
    Terms of Service
  </Link>
  <Link to="/cookie-policy" className="text-gray-400 hover:text-primary-400 transition-colors">
    Cookie Policy
  </Link>
</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;