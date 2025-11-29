import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../ui/ProjectCard';

const OffsetSection = () => {
  const projects = [
    {
      id: 1,
      title: 'Amazon Reforestation',
      description: 'Planting native trees in the Amazon rainforest',
      image: '🌳',
      creditsAvailable: 50000,
      pricePerCredit: 15,
      location: 'Brazil',
      type: 'Reforestation'
    },
    // Add more projects...
  ];

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            Carbon Offset Projects
          </h1>
          <p className="text-xl text-gray-300">
            Invest in verified projects that make real environmental impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OffsetSection;