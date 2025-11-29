import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-dark-300 rounded-2xl border border-primary-800 overflow-hidden hover:border-primary-600 transition-all duration-300"
    >
      <div className="p-6">
        <div className="text-4xl text-center mb-4">{project.image}</div>
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 mb-4">{project.description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Location:</span>
            <span className="text-white">{project.location}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Type:</span>
            <span className="text-primary-400">{project.type}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Credits Available:</span>
            <span className="text-white">{project.creditsAvailable.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Price per Credit:</span>
            <span className="text-white">${project.pricePerCredit}</span>
          </div>
        </div>

        <button className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors">
          Invest in Project
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;