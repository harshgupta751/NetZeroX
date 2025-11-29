import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import LegalTopbar from '../layout/LegalTopbar';
import AnimatedBackground from '../ui/AnimatedBackground';

const PrivacyPolicy = () => {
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
      <LegalTopbar title="Privacy Policy" />
      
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
              Privacy Policy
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
                <motion.p variants={listItemVariants} className="text-gray-300 mb-4">
                  At CarbonZero ("we," "our," or "us"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our carbon offset platform.
                </motion.p>
                <motion.p variants={listItemVariants} className="text-gray-300">
                  By accessing or using CarbonZero, you agree to the terms of this Privacy Policy. If you do not agree with the terms, please do not access the platform.
                </motion.p>
              </motion.section>

              {/* Information We Collect */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
                
                <motion.h3 variants={listItemVariants} className="text-xl font-semibold text-primary-400 mb-3">Personal Information</motion.h3>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2 mb-4">
                  <motion.li variants={listItemVariants}>Contact details (name, email address, phone number)</motion.li>
                  <motion.li variants={listItemVariants}>Company information (name, size, industry)</motion.li>
                  <motion.li variants={listItemVariants}>Business registration details</motion.li>
                  <motion.li variants={listItemVariants}>Payment information (processed through secure third-party providers)</motion.li>
                  <motion.li variants={listItemVariants}>Carbon emission data for offset calculation</motion.li>
                </motion.ul>

                <motion.h3 variants={listItemVariants} className="text-xl font-semibold text-primary-400 mb-3">Technical Information</motion.h3>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2 mb-4">
                  <motion.li variants={listItemVariants}>IP address and browser type</motion.li>
                  <motion.li variants={listItemVariants}>Device information and operating system</motion.li>
                  <motion.li variants={listItemVariants}>Usage data and platform interaction patterns</motion.li>
                  <motion.li variants={listItemVariants}>Cookies and tracking technologies (see Cookie Policy)</motion.li>
                </motion.ul>

                <motion.h3 variants={listItemVariants} className="text-xl font-semibold text-primary-400 mb-3">Blockchain Data</motion.h3>
                <motion.p variants={listItemVariants} className="text-gray-300 mb-2">
                  For transparency in carbon credit transactions, certain anonymized transaction data is recorded on the blockchain, including:
                </motion.p>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2">
                  <motion.li variants={listItemVariants}>Carbon credit purchase and retirement records</motion.li>
                  <motion.li variants={listItemVariants}>Timestamp and transaction hashes</motion.li>
                  <motion.li variants={listItemVariants}>Project allocation details (anonymized)</motion.li>
                </motion.ul>
              </motion.section>

              {/* How We Use Your Information */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2">
                  <motion.li variants={listItemVariants}>To provide and maintain our carbon offset services</motion.li>
                  <motion.li variants={listItemVariants}>To calculate and verify your carbon footprint</motion.li>
                  <motion.li variants={listItemVariants}>To process carbon credit purchases and transactions</motion.li>
                  <motion.li variants={listItemVariants}>To generate and verify carbon offset certificates</motion.li>
                  <motion.li variants={listItemVariants}>To communicate important updates about your account and services</motion.li>
                  <motion.li variants={listItemVariants}>To improve our platform and develop new features</motion.li>
                  <motion.li variants={listItemVariants}>To comply with legal obligations and environmental regulations</motion.li>
                  <motion.li variants={listItemVariants}>To prevent fraud and ensure platform security</motion.li>
                </motion.ul>
              </motion.section>

              {/* Data Sharing and Disclosure */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">4. Data Sharing and Disclosure</h2>
                
                <motion.h3 variants={listItemVariants} className="text-xl font-semibold text-primary-400 mb-3">We may share your information with:</motion.h3>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2 mb-4">
                  <motion.li variants={listItemVariants}><strong>Environmental Project Partners:</strong> Anonymized data for project impact reporting</motion.li>
                  <motion.li variants={listItemVariants}><strong>Verification Bodies:</strong> Required information for carbon credit certification</motion.li>
                  <motion.li variants={listItemVariants}><strong>Payment Processors:</strong> Secure payment handling partners</motion.li>
                  <motion.li variants={listItemVariants}><strong>Legal Authorities:</strong> When required by law or to protect our rights</motion.li>
                </motion.ul>

                <motion.h3 variants={listItemVariants} className="text-xl font-semibold text-primary-400 mb-3">We do NOT sell your personal information to third parties.</motion.h3>
              </motion.section>

              {/* Data Security */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
                <motion.p variants={listItemVariants} className="text-gray-300 mb-4">
                  We implement industry-standard security measures to protect your data:
                </motion.p>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2">
                  <motion.li variants={listItemVariants}>End-to-end encryption for all sensitive data</motion.li>
                  <motion.li variants={listItemVariants}>Secure blockchain technology for transaction records</motion.li>
                  <motion.li variants={listItemVariants}>Regular security audits and vulnerability assessments</motion.li>
                  <motion.li variants={listItemVariants}>Access controls and authentication protocols</motion.li>
                  <motion.li variants={listItemVariants}>Data backup and disaster recovery systems</motion.li>
                </motion.ul>
              </motion.section>

              {/* Your Rights */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">6. Your Rights</h2>
                <motion.p variants={listItemVariants} className="text-gray-300 mb-4">
                  You have the right to:
                </motion.p>
                <motion.ul variants={containerVariants} className="text-gray-300 list-disc list-inside space-y-2">
                  <motion.li variants={listItemVariants}>Access and review your personal information</motion.li>
                  <motion.li variants={listItemVariants}>Correct inaccurate or incomplete data</motion.li>
                  <motion.li variants={listItemVariants}>Request deletion of your personal data</motion.li>
                  <motion.li variants={listItemVariants}>Object to processing of your data</motion.li>
                  <motion.li variants={listItemVariants}>Data portability</motion.li>
                  <motion.li variants={listItemVariants}>Withdraw consent at any time</motion.li>
                </motion.ul>
                <motion.p variants={listItemVariants} className="text-gray-300 mt-4">
                  To exercise these rights, contact us at privacy@carbonzero.com
                </motion.p>
              </motion.section>

              {/* Data Retention */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">7. Data Retention</h2>
                <motion.p variants={listItemVariants} className="text-gray-300">
                  We retain your personal data only as long as necessary for the purposes outlined in this policy, or as required by law. Carbon offset transaction records are maintained indefinitely for environmental audit purposes but are anonymized where possible.
                </motion.p>
              </motion.section>

              {/* International Transfers */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">8. International Data Transfers</h2>
                <motion.p variants={listItemVariants} className="text-gray-300">
                  As a global carbon offset platform, your data may be processed in countries outside your residence. We ensure adequate protection through standard contractual clauses and compliance with international data protection standards.
                </motion.p>
              </motion.section>

              {/* Changes to Policy */}
              <motion.section variants={itemVariants} className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4">9. Changes to This Policy</h2>
                <motion.p variants={listItemVariants} className="text-gray-300">
                  We may update this Privacy Policy periodically. We will notify you of significant changes through email or platform notifications. Continued use of CarbonZero after changes constitutes acceptance of the updated policy.
                </motion.p>
              </motion.section>

              {/* Contact Information */}
              <motion.section variants={itemVariants}>
                <h2 className="text-2xl font-bold text-white mb-4">10. Contact Us</h2>
                <motion.p variants={listItemVariants} className="text-gray-300 mb-2">
                  If you have questions about this Privacy Policy or our data practices, contact us at:
                </motion.p>
                <motion.div variants={listItemVariants} className="text-primary-400">
                  <p>Email: privacy@carbonzero.com</p>
                  <p>Address: CarbonZero Inc., Sustainability Tower, Mumbai, India 400001</p>
                  <p>Phone: +91 22 1234 5678</p>
                </motion.div>
              </motion.section>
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

export default PrivacyPolicy;