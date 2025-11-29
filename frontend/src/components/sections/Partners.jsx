import React from 'react';
import { motion } from 'framer-motion';

const Partners = () => {
  const partners = ['Company A', 'Company B', 'Company C', 'Company D', 'Company E'];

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
            Trusted Partners
          </h2>
          <p className="text-xl text-gray-300">Leading companies already using our platform</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6 bg-dark-300 rounded-xl border border-primary-800"
            >
              <div className="text-gray-400 font-semibold">{partner}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;