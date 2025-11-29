import React, { useState } from 'react';
import { Leaf } from 'lucide-react';
import OTPInput from './OTPInput';
import AnimatedBackground from '../ui/AnimatedBackground';

const LoginModal = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleSendOtp = () => {
    if (email) {
      alert(`OTP sent to ${email}`);
      setShowOtpModal(true);
    }
  };

  const handleVerifyOtp = () => {
    const otpValue = otp.join('');
    if (otpValue.length === 6) {
      onLogin(email);
      alert('Authentication successful!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <AnimatedBackground count={50} />
      </div>
      
      <div className="relative bg-gray-800/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl max-w-md w-full border border-emerald-700/30">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full mb-4 animate-bounce">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Carbon Offset Platform</h1>
          <p className="text-emerald-400">Secure OTP Authentication</p>
        </div>

        {!showOtpModal ? (
          <div className="space-y-4 animate-fadeIn">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900 border border-emerald-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-all"
            />
            <button
              onClick={handleSendOtp}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-semibold hover:from-emerald-500 hover:to-emerald-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Send OTP
            </button>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <p className="text-gray-400 text-sm mb-4 text-center">Enter 6-digit OTP sent to {email}</p>
              <OTPInput otp={otp} setOtp={setOtp} />
            </div>
            <button
              onClick={handleVerifyOtp}
              disabled={otp.join('').length !== 6}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg font-semibold hover:from-emerald-500 hover:to-emerald-600 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Verify & Login
            </button>
            <button
              onClick={() => setShowOtpModal(false)}
              className="w-full py-2 text-emerald-400 hover:text-emerald-300 transition-all"
            >
              Change Email
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginModal;