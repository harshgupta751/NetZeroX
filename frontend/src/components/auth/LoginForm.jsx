import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AuthLayout from './AuthLayout';
import { authService } from '../../services/authService';

const LoginForm = ({ onSuccess, onSwitchToSignUp }) => {
  const [formData, setFormData] = useState({
    phone: '',
    email: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [usePhone, setUsePhone] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);


    try {
    const res= authService.sendOTP(email);
      
      onSuccess({
        [usePhone ? 'phone' : 'email']: usePhone ? formData.phone : formData.email,
        method: usePhone ? 'phone' : 'email'
      });
    } catch (error) {
      console.error('Login error:', error);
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

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to your CarbonZero account"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-dark-200/80 backdrop-blur-lg rounded-3xl border border-primary-800 p-8"
      >
        {/* Toggle between Phone and Email */}
        <div className="flex mb-6 bg-dark-300 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setUsePhone(true)}
            className={`flex-1 py-2 px-4 rounded-lg transition-all ${
              usePhone 
                ? 'bg-primary-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            📱 Phone
          </button>
          <button
            type="button"
            onClick={() => setUsePhone(false)}
            className={`flex-1 py-2 px-4 rounded-lg transition-all ${
              !usePhone 
                ? 'bg-primary-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            ✉️ Email
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              {usePhone ? 'Phone Number' : 'Email Address'}
            </label>
            <input
              type={usePhone ? "tel" : "email"}
              name={usePhone ? "phone" : "email"}
              value={usePhone ? formData.phone : formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-dark-300 border border-dark-400 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              placeholder={usePhone ? "+91 98765 43210" : "your@email.com"}
              required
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
                Sending OTP...
              </div>
            ) : (
              `Sign In with ${usePhone ? 'Phone' : 'Email'}`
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
            Don't have an account?{' '}
            <button
              onClick={onSwitchToSignUp}
              className="text-primary-400 hover:text-primary-300 font-semibold transition-colors"
            >
              Sign Up
            </button>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-400 text-sm mt-4"
        >
          By continuing, you agree to our Terms of Service and Privacy Policy
        </motion.p>
      </motion.div>
    </AuthLayout>
  );
};

export default LoginForm;