import React from 'react';
import { NAVIGATION_ITEMS } from '../../utils/constants';
import { scrollToSection } from '../../utils/animations';

 const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleNavClick = (id) => {
    scrollToSection(id);
    onClose();
  };

  return (
    <div className="md:hidden bg-gray-800 border-t border-emerald-700/30 animate-fadeIn">
      {NAVIGATION_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => handleNavClick(item.id)}
          className="w-full text-left px-6 py-3 hover:bg-emerald-900/30 transition-all"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default MobileMenu;
