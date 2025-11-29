import React from 'react';
import { motion } from 'framer-motion';

const AdvisorySection = () => {
  const services = [
    {
      icon: '📈',
      title: 'Carbon Strategy',
      description: 'Develop comprehensive carbon reduction and offsetting strategies tailored to your business needs.',
      features: ['Emissions Assessment', 'Target Setting', 'Roadmap Development']
    },
    {
      icon: '🔍',
      title: 'Audit & Verification',
      description: 'Third-party verification of your carbon footprint and offset projects for compliance and reporting.',
      features: ['ISO 14064 Compliance', 'Carbon Accounting', 'Verification Reports']
    },
    {
      icon: '🌿',
      title: 'Project Selection',
      description: 'Expert guidance in selecting the most impactful and credible offset projects for your portfolio.',
      features: ['Project Due Diligence', 'Impact Analysis', 'Portfolio Optimization']
    },
    {
      icon: '📊',
      title: 'Reporting & ESG',
      description: 'Comprehensive ESG reporting solutions to meet regulatory requirements and stakeholder expectations.',
      features: ['ESG Reporting', 'Stakeholder Communication', 'Regulatory Compliance']
    }
  ];

  const experts = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Climate Scientist',
      expertise: 'Carbon Accounting & Verification',
      experience: '15+ years'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Sustainability Advisor',
      expertise: 'ESG Strategy & Reporting',
      experience: '12+ years'
    },
    {
      name: 'Dr. Aisha Patel',
      role: 'Environmental Economist',
      expertise: 'Carbon Markets & Pricing',
      experience: '10+ years'
    }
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
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            Sustainability Advisory
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Expert guidance to navigate your carbon neutrality journey with confidence and compliance.
          </p>
        </motion.div>

        {/* Services */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Our Advisory Services
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-dark-200/80 backdrop-blur-sm p-8 rounded-3xl border border-primary-800 hover-lift group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-primary-400">
                      <span className="mr-3">✓</span>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Our Advisory Process
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Assessment', desc: 'Comprehensive carbon footprint analysis' },
              { step: '02', title: 'Strategy', desc: 'Custom carbon reduction roadmap' },
              { step: '03', title: 'Implementation', desc: 'Project selection and execution' },
              { step: '04', title: 'Reporting', desc: 'Ongoing monitoring and verification' }
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-dark-200/80 rounded-2xl border border-primary-800 relative"
              >
                <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary-600 transform -translate-y-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Expert Team */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
            Meet Our Experts
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {experts.map((expert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-200/80 backdrop-blur-sm p-6 rounded-3xl border border-primary-800 text-center hover-lift"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-primary-600 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                  {expert.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{expert.name}</h3>
                <p className="text-primary-400 mb-2">{expert.role}</p>
                <p className="text-gray-300 text-sm mb-2">{expert.expertise}</p>
                <p className="text-gray-400 text-xs">{expert.experience} experience</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-primary-900/30 to-green-900/30 rounded-3xl p-12 border border-primary-800"
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Expert Guidance?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our sustainability experts to develop your carbon strategy.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-colors"
          >
            Schedule Consultation
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default AdvisorySection;