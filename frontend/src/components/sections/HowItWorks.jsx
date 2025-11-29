import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Calculate Emissions',
      description: 'Use our AI-powered calculator to measure your carbon footprint',
      icon: '📊'
    },
    {
      number: '02',
      title: 'Browse Projects',
      description: 'Choose from verified green projects across various categories',
      icon: '🌱'
    },
    {
      number: '03',
      title: 'Purchase Credits',
      description: 'Buy carbon credits with transparent blockchain tracking',
      icon: '🔗'
    },
    {
      number: '04',
      title: 'Get Certified',
      description: 'Receive verified certificates for your sustainability efforts',
      icon: '🏆'
    }
  ];

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Simple steps to achieve carbon neutrality with complete transparency and verification
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-dark-200 p-6 rounded-2xl border border-primary-800 h-full transform hover:scale-105 transition-all duration-300">
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="text-primary-400 text-sm font-semibold mb-2">{step.number}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;