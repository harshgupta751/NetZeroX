import React from 'react';
import { motion } from 'framer-motion';
import CarbonCalculator from '../ui/CarbonCalculator';

const CalculatorSection = () => {
  const benefits = [
    {
      icon: '🎯',
      title: 'Accurate Calculation',
      description: 'Based on international standards and verified methodologies'
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your data is protected with enterprise-grade security'
    },
    {
      icon: '📊',
      title: 'Detailed Insights',
      description: 'Comprehensive breakdown of your carbon footprint sources'
    },
    {
      icon: '🌿',
      title: 'Actionable Plan',
      description: 'Personalized recommendations to reduce your impact'
    }
  ];

  const emissionSources = [
    { source: 'Electricity', icon: '⚡', color: 'from-yellow-500 to-orange-500' },
    { source: 'Transportation', icon: '🚗', color: 'from-blue-500 to-cyan-500' },
    { source: 'Heating', icon: '🔥', color: 'from-red-500 to-pink-500' },
    { source: 'Business Travel', icon: '✈️', color: 'from-purple-500 to-indigo-500' },
    { source: 'Supply Chain', icon: '📦', color: 'from-green-500 to-emerald-500' },
    { source: 'Waste', icon: '🗑️', color: 'from-gray-500 to-slate-500' }
  ];

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            Carbon Footprint Calculator
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Measure your environmental impact and discover how you can contribute to a sustainable future through verified offset projects.
          </p>
        </motion.div>

        {/* Calculator Component */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <CarbonCalculator />
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Why Calculate Your Footprint?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl border border-primary-800 text-center hover-lift group"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Emission Sources */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Common Emission Sources
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {emissionSources.map((source, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="text-center p-4 bg-dark-200/80 rounded-2xl border border-primary-800 hover-lift"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${source.color} rounded-xl flex items-center justify-center mx-auto mb-2 text-white text-xl`}>
                  {source.icon}
                </div>
                <div className="text-sm font-medium text-gray-300">{source.source}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-primary-900/30 to-green-900/30 rounded-3xl p-12 border border-primary-800"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Take Action?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Once you've calculated your carbon footprint, explore our verified offset projects to start your journey to carbon neutrality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-colors"
            >
              Browse Offset Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-bold rounded-xl transition-colors"
            >
              Get Advisory Support
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CalculatorSection;