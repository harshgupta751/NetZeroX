import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import AuthLayout from './AuthLayout';

const OTPVerification = ({ userData, onBack }) => {
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const inputsRef = useRef([]);
  const { login } = useAuth();

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Auto-focus next input
    if (element.value && index < 5) {
      inputsRef.current[index + 1].focus();
    }

    // Auto-submit when all fields are filled
    if (newOtp.every(digit => digit !== '')) {
      handleVerify(newOtp.join(''));
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleVerify = async (enteredOtp) => {
    setIsLoading(true);
    setError('');

    try {
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In real app, verify OTP with backend
      if (enteredOtp === '123456') { // Demo OTP
        const user = {
          id: '1',
          name: 'Hashit Singh Tomar',
          email: userData.email || 'hashit@example.com',
          phone: userData.phone || '+91 98765 43210',
          joinedDate: new Date().toISOString()
        };
        
        login(user, 'demo_jwt_token_here');
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch (error) {
      setError('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Resend OTP logic here
      console.log('Resending OTP to:', userData[userData.method]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Verify OTP"
      subtitle={`Enter the 6-digit code sent to your ${userData?.method}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-dark-200/80 backdrop-blur-lg rounded-3xl border border-primary-800 p-8"
      >
        {/* OTP Input Fields */}
        <div className="flex justify-center space-x-2 mb-6">
          {otp.map((data, index) => (
            <motion.input
              key={index}
              type="text"
              maxLength="1"
              value={data}
              ref={(el) => inputsRef.current[index] = el}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              disabled={isLoading}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="w-12 h-12 text-center text-lg font-semibold bg-dark-300 border-2 border-primary-600 rounded-xl focus:border-primary-400 focus:outline-none disabled:opacity-50 transition-all duration-300"
            />
          ))}
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-center mb-4 text-sm"
          >
            {error}
          </motion.p>
        )}

        <div className="space-y-4">
          <motion.button
            onClick={() => handleVerify(otp.join(''))}
            disabled={isLoading || otp.some(digit => digit === '')}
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
                Verifying...
              </div>
            ) : (
              'Verify OTP'
            )}
          </motion.button>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={onBack}
              disabled={isLoading}
              className="text-primary-400 hover:text-primary-300 transition-colors disabled:opacity-50"
            >
              ← Back to Login
            </button>
            
            <button
              type="button"
              onClick={handleResendOTP}
              disabled={isLoading}
              className="text-primary-400 hover:text-primary-300 transition-colors disabled:opacity-50"
            >
              Resend OTP
            </button>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-400 text-sm mt-6"
        >
          Demo OTP: <span className="text-primary-400 font-mono">123456</span>
        </motion.p>
      </motion.div>
    </AuthLayout>
  );
};

export default OTPVerification;