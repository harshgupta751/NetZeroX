import React from 'react';
import { motion } from 'framer-motion';

const BlockchainSection = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            Blockchain Verified
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Every carbon credit is transparently tracked on the blockchain to prevent fraud and ensure authenticity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Transparent Tracking', desc: 'Real-time monitoring of credit issuance and retirement' },
            { title: 'Fraud Prevention', desc: 'Immutable records prevent double counting and fraud' },
            { title: 'Instant Verification', desc: 'Verify any credit instantly with blockchain explorer' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlockchainSection;