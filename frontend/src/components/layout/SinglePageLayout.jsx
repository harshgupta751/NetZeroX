import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MainNavbar from './MainNavbar';
import Footer from './Footer';
import Chatbot from '../ui/Chatbot';
import AnimatedBackground from '../ui/AnimatedBackground';

// Import all sections
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import OffsetSection from '../sections/OffsetSection';
import AdvisorySection from '../sections/AdvisorySection';
import FAQSection from '../sections/FAQSection';
import CalculatorSection from '../sections/CalculatorSection';
import ContactSection from '../sections/ContactSection';

const SinglePageLayout = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScroll();

  // Parallax effects
  const backgroundY = useTransform(scrollY, [0, 500], [0, 100]);
  const contentY = useTransform(scrollY, [0, 300], [0, -50]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'offset', 'advisory', 'faq', 'calculator', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      {/* Fixed Navigation */}
      <MainNavbar activeSection={activeSection} onSectionClick={scrollToSection} />
      
      {/* Main Content */}
      <motion.div style={{ y: contentY }}>
        <section id="home">
          <HeroSection onExploreClick={() => scrollToSection('about')} />
        </section>
        
        <section id="about">
          <AboutSection />
        </section>
        
        <section id="offset">
          <OffsetSection />
        </section>
        
        <section id="advisory">
          <AdvisorySection />
        </section>
        
        <section id="faq">
          <FAQSection />
        </section>
        
        <section id="calculator">
          <CalculatorSection />
        </section>
        
        <section id="contact">
          <ContactSection />
        </section>
      </motion.div>
      
      <Chatbot />
      <Footer />
    </div>
  );
};

export default SinglePageLayout;