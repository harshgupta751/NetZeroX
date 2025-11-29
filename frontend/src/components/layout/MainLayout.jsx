import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import MainNavbar from './MainNavbar';
import Footer from './Footer';
import Chatbot from '../ui/Chatbot';
import AnimatedBackground from '../ui/AnimatedBackground';

// Import all sections
import HomeSection from '../sections/HomeSection';
import AboutSection from '../sections/AboutSection';
import OffsetSection from '../sections/OffsetSection';
import AdvisorySection from '../sections/AdvisorySection';
import FAQSection from '../sections/FAQSection';
import CalculatorSection from '../sections/CalculatorSection';
import ContactSection from '../sections/ContactSection';
import DashboardSection from '../sections/DashboardSection';

const MainLayout = () => {
  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      <MainNavbar />
      
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomeSection />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/offset" element={<OffsetSection />} />
          <Route path="/advisory" element={<AdvisorySection />} />
          <Route path="/faq" element={<FAQSection />} />
          <Route path="/calculator" element={<CalculatorSection />} />
          <Route path="/contact" element={<ContactSection />} />
          <Route path="/dashboard" element={<DashboardSection />} />
        </Routes>
      </AnimatePresence>
      
      <Chatbot />
      <Footer />
    </div>
  );
};

export default MainLayout;