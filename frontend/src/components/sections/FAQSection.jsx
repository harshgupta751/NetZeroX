import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What is carbon offsetting and how does it work?",
      answer: "Carbon offsetting is a process where individuals or companies compensate for their carbon emissions by funding equivalent carbon dioxide saving projects elsewhere. When you purchase carbon credits through our platform, each credit represents one tonne of CO₂ that's either removed from the atmosphere or prevented from being emitted through verified environmental projects."
    },
    {
      question: "How do you ensure the credibility of carbon credits?",
      answer: "We use blockchain technology to create transparent, immutable records for every carbon credit. Each credit is independently verified, tracked from issuance to retirement, and cannot be double-counted. Our verification process follows international standards including Verified Carbon Standard (VCS) and Gold Standard."
    },
    {
      question: "What types of projects do you support?",
      answer: "We support a diverse portfolio of projects including renewable energy (solar, wind), reforestation and afforestation, energy efficiency, waste-to-energy, and methane capture projects. All projects undergo rigorous due diligence to ensure they deliver real, additional, and permanent emissions reductions."
    },
    {
      question: "How is the price of carbon credits determined?",
      answer: "Credit prices vary based on project type, verification standards, co-benefits, and market demand. Typically ranging from $10-$50 per tonne of CO₂. Higher-priced credits often support projects with additional social and environmental benefits beyond carbon reduction."
    },
    {
      question: "Can small businesses afford carbon offsetting?",
      answer: "Absolutely! We offer flexible solutions for businesses of all sizes. Small businesses can start with offsetting specific activities or a percentage of their emissions. Our calculator helps you understand costs, and we offer payment plans for larger offset commitments."
    },
    {
      question: "How do I report carbon offsets to stakeholders?",
      answer: "We provide comprehensive reporting packages including certificates, blockchain transaction records, and impact metrics that you can share with stakeholders, regulators, and in your sustainability reports. Our advisory team can help with ESG reporting frameworks."
    },
    {
      question: "What's the difference between reduction and offsetting?",
      answer: "Reduction involves directly lowering your own emissions through efficiency improvements and process changes. Offsetting addresses emissions you can't eliminate by supporting external projects. A complete climate strategy includes both reduction efforts and offsetting for remaining emissions."
    },
    {
      question: "How long does it take to become carbon neutral?",
      answer: "The timeline varies by organization size and complexity. Many businesses achieve carbon neutrality within 3-12 months. We start with a comprehensive assessment, develop a phased strategy, and support implementation. Continuous monitoring ensures ongoing neutrality."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about carbon offsetting and our platform.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4 mb-16"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-dark-200/80 backdrop-blur-sm rounded-2xl border border-primary-800 overflow-hidden hover-lift"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-dark-300/50 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-primary-400 text-xl flex-shrink-0"
                >
                  ▼
                </motion.span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4">
                      <p className="text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-primary-900/30 to-green-900/30 rounded-3xl p-12 border border-primary-800"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Our support team is here to help you with any questions about carbon offsetting and our platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
            >
              Contact Support
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-colors"
            >
              Schedule Demo
            </motion.button>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {[
            { title: 'Carbon Calculator', desc: 'Calculate your footprint', link: '/calculator' },
            { title: 'Offset Projects', desc: 'Browse verified projects', link: '/offset' },
            { title: 'Get Advisory', desc: 'Expert guidance', link: '/advisory' }
          ].map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              whileHover={{ scale: 1.05, y: -5 }}
              className="block p-6 bg-dark-200/80 backdrop-blur-sm rounded-2xl border border-primary-800 text-center hover-lift group"
            >
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default FAQSection;