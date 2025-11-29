import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AuthLayout from './AuthLayout';

const SignUpForm = ({ onSuccess, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    companySize: '',
    industry: '',
    phone: '',
    email: '',
    usePhone: true
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call to send OTP
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In real app, you would call your backend here
      console.log('Sign up data:', formData);
      
      onSuccess({
        ...formData,
        method: formData.usePhone ? 'phone' : 'email'
      });
    } catch (error) {
      console.error('Sign up error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const companySizes = [
    '1-10 employees',
    '11-50 employees',
    '51-200 employees',
    '201-500 employees',
    '501-1000 employees',
    '1000+ employees'
  ];

  const industries = [
    'Technology',
    'Manufacturing',
    'Retail',
    'Healthcare',
    'Finance',
    'Education',
    'Energy',
    'Transportation',
    'Agriculture',
    'Other'
  ];

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join CarbonZero and start your sustainability journey"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-dark-200/80 backdrop-blur-lg rounded-3xl border border-primary-800 p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                placeholder="John"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                placeholder="Doe"
              />
            </div>
          </div>

          {/* Company Information */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              placeholder="Your company name"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Company Size *
              </label>
              <select
                name="companySize"
                value={formData.companySize}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              >
                <option value="">Select company size</option>
                {companySizes.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Industry *
              </label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              >
                <option value="">Select industry</option>
                {industries.map((industry) => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Contact Method Toggle */}
          <div className="flex mb-6 bg-dark-300 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setFormData({...formData, usePhone: true})}
              className={`flex-1 py-2 px-4 rounded-lg transition-all ${
                formData.usePhone 
                  ? 'bg-primary-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              📱 Phone
            </button>
            <button
              type="button"
              onClick={() => setFormData({...formData, usePhone: false})}
              className={`flex-1 py-2 px-4 rounded-lg transition-all ${
                !formData.usePhone 
                  ? 'bg-primary-600 text-white shadow-lg' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              ✉️ Email
            </button>
          </div>

          {/* Contact Information */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              {formData.usePhone ? 'Phone Number *' : 'Email Address *'}
            </label>
            <input
              type={formData.usePhone ? "tel" : "email"}
              name={formData.usePhone ? "phone" : "email"}
              value={formData.usePhone ? formData.phone : formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              placeholder={formData.usePhone ? "+91 98765 43210" : "your@email.com"}
            />
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
            className="w-full py-4 bg-gradient-to-r from-primary-600 to-green-500 text-white font-bold rounded-xl hover:from-primary-700 hover:to-green-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                />
                Creating Account...
              </div>
            ) : (
              `Create Account`
            )}
          </motion.button>
        </form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center mt-6"
        >
          <p className="text-gray-400 text-sm">
            Already have an account?{' '}
            <button
              onClick={onSwitchToLogin}
              className="text-primary-400 hover:text-primary-300 font-semibold transition-colors"
            >
              Sign In
            </button>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-400 text-sm mt-4"
        >
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </motion.p>
      </motion.div>
    </AuthLayout>
  );
};

export default SignUpForm;