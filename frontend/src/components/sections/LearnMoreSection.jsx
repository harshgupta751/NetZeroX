import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PublicTopbar from '../layout/PublicTopbar';
import PublicFooter from '../layout/PublicFooter';
import AnimatedBackground from '../ui/AnimatedBackground';

const LearnMoreSection = () => {
  const features = [
    {
      icon: '🔒',
      title: 'Blockchain Verified',
      description: 'Every carbon credit is transparently tracked on blockchain to prevent fraud and ensure authenticity.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🌍',
      title: 'Global Impact',
      description: 'Support environmental projects worldwide from reforestation to renewable energy initiatives.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '📊',
      title: 'Real-time Tracking',
      description: 'Monitor your carbon offset impact in real-time with detailed analytics and reporting.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🤝',
      title: 'Corporate Partnership',
      description: 'Join leading companies in their journey towards carbon neutrality and sustainability.',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Calculate Your Footprint',
      description: 'Use our AI-powered calculator to measure your carbon emissions',
      icon: '🧮'
    },
    {
      step: '02',
      title: 'Browse Verified Projects',
      description: 'Choose from certified environmental projects across various categories',
      icon: '🌿'
    },
    {
      step: '03',
      title: 'Purchase Carbon Credits',
      description: 'Invest in projects with transparent blockchain tracking',
      icon: '💳'
    },
    {
      step: '04',
      title: 'Get Certified & Track Impact',
      description: 'Receive verified certificates and monitor your environmental impact',
      icon: '🏆'
    }
  ];

  const projects = [
    {
      icon: '🌳',
      title: 'Reforestation',
      description: 'Plant trees and restore natural ecosystems',
      impact: '50K+ trees planted'
    },
    {
      icon: '☀️',
      title: 'Renewable Energy',
      description: 'Solar and wind power projects',
      impact: '100MW+ capacity'
    },
    {
      icon: '🌊',
      title: 'Ocean Cleanup',
      description: 'Remove plastic waste from oceans',
      impact: '10K+ tons cleaned'
    },
    {
      icon: '🏭',
      title: 'Carbon Capture',
      description: 'Direct air capture technology',
      impact: '5K+ tons captured'
    }
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$99',
      period: '/month',
      description: 'Perfect for small businesses starting their sustainability journey',
      features: ['Up to 100 tons CO₂/month', 'Basic reporting', 'Email support', '5 projects access']
    },
    {
      name: 'Professional',
      price: '$499',
      period: '/month',
      description: 'Ideal for growing businesses with comprehensive needs',
      features: ['Up to 1000 tons CO₂/month', 'Advanced analytics', 'Priority support', 'All projects access', 'Custom certificates']
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'For large corporations with complex sustainability requirements',
      features: ['Unlimited carbon offsetting', 'Dedicated account manager', 'API access', 'Custom integrations', 'White-label solutions']
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Tonnes CO₂ Offset', icon: '🌍' },
    { number: '200+', label: 'Verified Projects', icon: '✅' },
    { number: '150+', label: 'Corporate Partners', icon: '🤝' },
    { number: '95%', label: 'Satisfaction Rate', icon: '⭐' }
  ];

  return (
    <div className="min-h-screen">
        <AnimatedBackground/>
      <PublicTopbar />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent"
          >
            Carbon Offset Marketplace 2.0
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Transform your corporate sustainability with blockchain-verified carbon credits. 
            Measure, offset, and track your environmental impact in real-time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Link to="/auth">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-primary-500/25"
              >
                🚀 Get Started Free
              </motion.button>
            </Link>
            <motion.button
              onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-all duration-300"
            >
              📖 Learn More
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-4"
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-primary-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-dark-200">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
              Why Choose CarbonZero?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The next-generation platform for transparent, verifiable carbon offsetting
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-dark-300 p-8 rounded-3xl border border-primary-800 hover-lift group"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl text-white">{feature.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Simple steps to achieve carbon neutrality with complete transparency
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                <div className="bg-dark-200 p-8 rounded-3xl border border-primary-800 h-full hover-lift">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <div className="text-primary-400 text-sm font-semibold mb-2">{step.step}</div>
                  <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
                
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary-600 transform -translate-y-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-dark-200">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our verified environmental projects making real impact worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-dark-300 p-6 rounded-3xl border border-primary-800 text-center hover-lift group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="text-primary-400 font-semibold text-sm">
                  {project.impact}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/auth">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
              >
                Explore All Projects
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose the plan that fits your sustainability goals
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className={`bg-dark-300 p-8 rounded-3xl border ${
                  plan.name === 'Professional' 
                    ? 'border-primary-500 ring-2 ring-primary-500/20' 
                    : 'border-primary-800'
                } hover-lift relative`}
              >
                {plan.name === 'Professional' && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-4">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary-400">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-300">
                      <span className="text-primary-400 mr-3">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link to="/auth">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 font-semibold rounded-xl transition-colors ${
                      plan.name === 'Professional'
                        ? 'bg-primary-600 hover:bg-primary-700 text-white'
                        : 'border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white'
                    }`}
                  >
                    {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 bg-dark-200">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get answers to common questions about carbon offsetting
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "What is carbon offsetting?",
                answer: "Carbon offsetting allows businesses to compensate for their emissions by funding environmental projects that reduce or remove CO₂ from the atmosphere."
              },
              {
                question: "How are projects verified?",
                answer: "All projects undergo rigorous third-party verification and are tracked on blockchain for complete transparency and auditability."
              },
              {
                question: "Can small businesses participate?",
                answer: "Absolutely! We offer flexible plans suitable for businesses of all sizes, from startups to enterprises."
              },
              {
                question: "What's the minimum commitment?",
                answer: "No minimum commitment required. Start with what you can offset and scale as your business grows."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-300 p-6 rounded-2xl border border-primary-800"
              >
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-900/30 to-green-900/30 rounded-3xl p-12 border border-primary-800"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join hundreds of companies already using CarbonZero to achieve their sustainability goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-colors"
                >
                  Start Your Journey
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-bold rounded-xl transition-colors"
              >
                Schedule Demo
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};

export default LearnMoreSection;