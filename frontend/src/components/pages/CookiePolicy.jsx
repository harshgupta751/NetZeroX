import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LegalTopbar from '../layout/LegalTopbar';
import AnimatedBackground from '../ui/AnimatedBackground';

const CookiePolicy = () => {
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const cookieTypes = [
    {
      category: "Essential Cookies",
      purpose: "Required for basic platform functionality",
      examples: ["Authentication", "Session management", "Security features"],
      duration: "Session or longer if required"
    },
    {
      category: "Performance Cookies",
      purpose: "Help us understand how users interact with our platform",
      examples: ["Page load times", "Error tracking", "Feature usage"],
      duration: "Up to 24 months"
    },
    {
      category: "Analytics Cookies",
      purpose: "Collect information about platform usage patterns",
      examples: ["Visitor counts", "Popular features", "User journey tracking"],
      duration: "Up to 12 months"
    },
    {
      category: "Functional Cookies",
      purpose: "Remember your preferences and settings",
      examples: ["Language selection", "Region settings", "Display preferences"],
      duration: "Up to 12 months"
    },
    {
      category: "Advertising Cookies",
      purpose: "Deliver relevant sustainability content (optional)",
      examples: ["Campaign performance", "Content recommendations"],
      duration: "Up to 6 months"
    }
  ];

  return (
    <div className="min-h-screen bg-dark-100">
        <AnimatedBackground/>
      <LegalTopbar title="Cookie Policy" />
      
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
              Cookie Policy
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300"
            >
              Last updated: January 15, 2024
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="bg-dark-200/80 backdrop-blur-sm rounded-3xl border border-primary-800 p-8"
          >
            <div className="prose prose-invert max-w-none">
              {/* Introduction */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
                <motion.p className="text-gray-300 mb-4">
                  This Cookie Policy explains how CarbonZero ("we," "our," or "us") uses cookies and similar technologies to recognize you when you visit our platform.
                </motion.p>
                <motion.p className="text-gray-300">
                  By using CarbonZero, you consent to the use of cookies as described in this policy.
                </motion.p>
              </motion.section>

              {/* Types of Cookies We Use */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-6">2. Types of Cookies We Use</h2>
                
                <motion.div variants={containerVariants} className="space-y-6">
                  {cookieTypes.map((cookie, index) => (
                    <motion.div
                      key={index}
                      variants={cardVariants}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="bg-dark-300 p-6 rounded-2xl border border-primary-800 hover-lift"
                    >
                      <h3 className="text-xl font-bold text-primary-400 mb-3">{cookie.category}</h3>
                      <p className="text-gray-300 mb-3"><strong>Purpose:</strong> {cookie.purpose}</p>
                      <p className="text-gray-300 mb-2"><strong>Examples:</strong></p>
                      <ul className="text-gray-300 list-disc list-inside space-y-1 mb-3">
                        {cookie.examples.map((example, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * idx }}
                          >
                            {example}
                          </motion.li>
                        ))}
                      </ul>
                      <p className="text-gray-300"><strong>Duration:</strong> {cookie.duration}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>

              {/* Continue with other sections... */}

            </div>
          </motion.div>

          {/* Cookie Management CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center mt-8 p-6 bg-primary-900/30 rounded-2xl border border-primary-800"
          >
            <motion.h3 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl font-bold text-white mb-2"
            >
              Manage Your Cookie Preferences
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-gray-300 mb-4"
            >
              You can update your cookie settings at any time through your account preferences.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
              >
                Update Cookie Settings
              </motion.button>
              <Link to="/learn-more">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-colors"
                >
                  Back to Home
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;