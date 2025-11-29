import React from 'react';
import { motion } from 'framer-motion';
import AnimatedBackground from '../ui/AnimatedBackground';
import AuthNavbar from '../layout/AuthNavbar';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <AuthNavbar />
      
      <div className="flex items-center justify-center min-h-screen pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md mx-4"
        >
          <div className="text-center mb-8">
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent"
            >
              CarbonZero
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-semibold text-white mb-2"
            >
              {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-400"
            >
              {subtitle}
            </motion.p>
          </div>

          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;