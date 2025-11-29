import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../ui/ProjectCard';

const FeaturedProjects = () => {
  const projects = [
    {
      id: 1,
      title: 'Amazon Reforestation',
      description: 'Planting native trees in the Amazon rainforest to restore biodiversity and capture CO2',
      image: '🌳',
      creditsAvailable: 50000,
      pricePerCredit: 15,
      location: 'Brazil',
      type: 'Reforestation'
    },
    {
      id: 2,
      title: 'Solar Power Initiative',
      description: 'Developing solar farms to replace fossil fuel energy sources in rural India',
      image: '☀️',
      creditsAvailable: 75000,
      pricePerCredit: 20,
      location: 'India',
      type: 'Renewable Energy'
    },
    {
      id: 3,
      title: 'Ocean Cleanup',
      description: 'Removing plastic waste from oceans and converting it to sustainable products',
      image: '🌊',
      creditsAvailable: 30000,
      pricePerCredit: 25,
      location: 'Pacific Ocean',
      type: 'Waste Management'
    }
  ];

  return (
    <section className="py-20 px-4 bg-dark-200">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Invest in verified environmental projects that make a real difference
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;