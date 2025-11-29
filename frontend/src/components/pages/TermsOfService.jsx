import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LegalTopbar from '../layout/LegalTopbar';
import AnimatedBackground from '../ui/AnimatedBackground';

const TermsOfService = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-dark-100">
        <AnimatedBackground/>
      <LegalTopbar title="Terms of Service" />
      
      <div className="pt-20">
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent"
            >
              Terms of Service
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300"
            >
              Effective date: January 15, 2024
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="bg-dark-200/80 backdrop-blur-sm rounded-3xl border border-primary-800 p-8"
          >
            <div className="prose prose-invert max-w-none">
              {/* Agreement */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">1. Agreement to Terms</h2>
                <motion.p variants={listItemVariants} className="text-gray-300">
                  By accessing or using CarbonZero ("the Platform"), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using the Platform.
                </motion.p>
              </motion.section>

              {/* Definitions */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">2. Definitions</h2>
                <motion.ul variants={containerVariants} className="text-gray-300 space-y-3">
                  <motion.li variants={listItemVariants}><strong>"Platform"</strong> refers to CarbonZero carbon offset marketplace</motion.li>
                  <motion.li variants={listItemVariants}><strong>"User"</strong> refers to any individual or entity using the Platform</motion.li>
                  <motion.li variants={listItemVariants}><strong>"Carbon Credit"</strong> represents one tonne of CO₂ equivalent reduced or removed from the atmosphere</motion.li>
                  <motion.li variants={listItemVariants}><strong>"Project"</strong> refers to verified environmental initiatives available for investment</motion.li>
                  <motion.li variants={listItemVariants}><strong>"Certificate"</strong> refers to digital proof of carbon offset achievement</motion.li>
                </motion.ul>
              </motion.section>

              {/* Account Registration */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">3. Account Registration</h2>
                <motion.p variants={listItemVariants} className="text-gray-300 mb-4">
                  To use CarbonZero services, you must:
                </motion.p>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2 mb-4">
                  <motion.li variants={listItemVariants}>Provide accurate and complete registration information</motion.li>
                  <motion.li variants={listItemVariants}>Maintain the security of your account credentials</motion.li>
                  <motion.li variants={listItemVariants}>Be at least 18 years old or have parental consent</motion.li>
                  <motion.li variants={listItemVariants}>Use the Platform for legitimate business purposes only</motion.li>
                </motion.ul>
                <motion.p variants={listItemVariants} className="text-gray-300">
                  You are responsible for all activities under your account. Notify us immediately of any unauthorized use.
                </motion.p>
              </motion.section>

              {/* Continue with other sections... */}
              {/* (Rest of the content with similar animation patterns) */}

            </div>
          </motion.div>

          {/* Back to Home */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-8"
          >
            <Link to="/learn-more">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
              >
                Back to Home
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;