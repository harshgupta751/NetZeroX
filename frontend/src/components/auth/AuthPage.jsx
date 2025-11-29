import React, { useState } from 'react';
import { motion } from 'framer-motion';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import OTPVerification from './OTPVerification';

const AuthPage = () => {
  const [authStep, setAuthStep] = useState('login'); // 'login', 'signup', or 'verify'
  const [userData, setUserData] = useState(null);

  const handleLoginSuccess = (data) => {
    setUserData(data);
    setAuthStep('verify');
  };

  const handleSignUpSuccess = (data) => {
    setUserData(data);
    setAuthStep('verify');
  };

  const handleBackToLogin = () => {
    setAuthStep('login');
    setUserData(null);
  };

  const switchToSignUp = () => {
    setAuthStep('signup');
  };

  const switchToLogin = () => {
    setAuthStep('login');
  };

  return (
    <div>
      {authStep === 'login' && (
        <LoginForm onSuccess={handleLoginSuccess} onSwitchToSignUp={switchToSignUp} />
      )}
      {authStep === 'signup' && (
        <SignUpForm onSuccess={handleSignUpSuccess} onSwitchToLogin={switchToLogin} />
      )}
      {authStep === 'verify' && (
        <OTPVerification 
          userData={userData} 
          onBack={handleBackToLogin}
          isSignUp={authStep === 'signup'}
        />
      )}
    </div>
  );
};

export default AuthPage;