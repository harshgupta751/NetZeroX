import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollPosition';

const AboutSection = () => {
  const sectionRef = useScrollAnimation();

  const features = [
    {
      icon: '🔒',
      title: 'Blockchain Verified',
      description: 'Every carbon credit is transparently tracked on blockchain to prevent fraud and ensure authenticity.'
    },
    {
      icon: '🌍',
      title: 'Global Impact',
      description: 'Support environmental projects worldwide from reforestation to renewable energy initiatives.'
    },
    {
      icon: '📊',
      title: 'Real-time Tracking',
      description: 'Monitor your carbon offset impact in real-time with detailed analytics and reporting.'
    },
    {
      icon: '🤝',
      title: 'Corporate Partnership',
      description: 'Join leading companies in their journey towards carbon neutrality and sustainability.'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Tonnes CO₂ Offset' },
    { number: '200+', label: 'Verified Projects' },
    { number: '150+', label: 'Corporate Partners' },
    { number: '95%', label: 'Satisfaction Rate' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            About CarbonZero
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're revolutionizing the carbon offset market with blockchain technology, 
            bringing transparency, trust, and real impact to corporate sustainability.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="bg-dark-200/80 backdrop-blur-sm p-8 rounded-3xl border border-primary-800 hover-lift">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To make carbon offsetting accessible, transparent, and impactful for businesses 
                of all sizes by leveraging cutting-edge technology and verified environmental projects.
              </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <div className="bg-dark-200/80 backdrop-blur-sm p-8 rounded-3xl border border-primary-800 hover-lift">
              <div className="text-4xl mb-4">🔮</div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                A world where every business can easily achieve carbon neutrality through 
                trusted, verifiable offset projects that create meaningful environmental change.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-center mb-12 text-white"
          >
            Why Choose CarbonZero?
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl border border-primary-800 hover-lift group"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-900/30 to-green-900/30 rounded-3xl p-8 mb-20 border border-primary-800"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Our Story
          </motion.h2>
          <motion.p variants={itemVariants} className="text-xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
            Founded in 2023, CarbonZero emerged from a simple observation: the carbon offset market 
            was plagued by opacity, fraud, and inefficiency. We set out to build a platform that 
            leverages blockchain technology to bring unprecedented transparency and trust to 
            corporate sustainability efforts.
          </motion.p>
          
          <motion.div
            variants={itemVariants}
            className="bg-dark-200/80 backdrop-blur-sm p-8 rounded-3xl border border-primary-800 mt-8"
          >
            <p className="text-lg text-primary-400 font-semibold italic">
              "We believe that technology can be the greatest enabler of environmental change. 
              By making carbon offsetting transparent and accessible, we're empowering businesses 
              to become active participants in the fight against climate change."
            </p>
            <p className="text-gray-400 mt-4">- The CarbonZero Team</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutSection;