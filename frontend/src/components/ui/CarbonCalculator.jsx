import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CarbonCalculator = () => {
  const [formData, setFormData] = useState({
    electricity: '',
    gas: '',
    vehicle: '',
    flights: '',
    diet: 'average'
  });

  const [result, setResult] = useState(null);

  const calculateCarbon = () => {
    // Simplified calculation (in kg CO2)
    const electricityEmissions = parseFloat(formData.electricity) * 0.5 || 0;
    const gasEmissions = parseFloat(formData.gas) * 2.3 || 0;
    const vehicleEmissions = parseFloat(formData.vehicle) * 2.3 || 0;
    const flightEmissions = parseFloat(formData.flights) * 90 || 0;
    
    const dietMultipliers = {
      vegetarian: 1.7,
      vegan: 1.5,
      average: 2.5,
      meat: 3.3
    };
    const dietEmissions = dietMultipliers[formData.diet] * 365 || 0;

    const totalEmissions = electricityEmissions + gasEmissions + vehicleEmissions + flightEmissions + dietEmissions;
    const creditsNeeded = Math.ceil(totalEmissions / 1000); // 1 credit = 1 ton CO2

    setResult({
      totalEmissions: Math.round(totalEmissions),
      creditsNeeded,
      cost: creditsNeeded * 25 // Average $25 per credit
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-dark-200 rounded-2xl border border-primary-800">
      <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
        Carbon Footprint Calculator
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Monthly Electricity (kWh)
          </label>
          <input
            type="number"
            name="electricity"
            value={formData.electricity}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-dark-300 border border-dark-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., 300"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Monthly Natural Gas (therms)
          </label>
          <input
            type="number"
            name="gas"
            value={formData.gas}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-dark-300 border border-dark-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., 50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Vehicle Miles (monthly)
          </label>
          <input
            type="number"
            name="vehicle"
            value={formData.vehicle}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-dark-300 border border-dark-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., 1000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Flight Hours (yearly)
          </label>
          <input
            type="number"
            name="flights"
            value={formData.flights}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-dark-300 border border-dark-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., 10"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Diet Type
          </label>
          <select
            name="diet"
            value={formData.diet}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-dark-300 border border-dark-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="vegan">Vegan</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="average">Average</option>
            <option value="meat">Meat-heavy</option>
          </select>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={calculateCarbon}
        className="w-full py-3 px-4 bg-gradient-to-r from-primary-600 to-green-500 text-white font-semibold rounded-lg hover:from-primary-700 hover:to-green-600 transition-all"
      >
        Calculate My Carbon Footprint
      </motion.button>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-6 bg-dark-300 rounded-xl border border-primary-700"
        >
          <h3 className="text-xl font-bold text-center mb-4 text-primary-400">
            Your Carbon Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-dark-400 rounded-lg">
              <div className="text-2xl font-bold text-primary-300">{result.totalEmissions} kg</div>
              <div className="text-sm text-gray-400">CO2 per year</div>
            </div>
            <div className="p-4 bg-dark-400 rounded-lg">
              <div className="text-2xl font-bold text-primary-300">{result.creditsNeeded}</div>
              <div className="text-sm text-gray-400">Credits Needed</div>
            </div>
            <div className="p-4 bg-dark-400 rounded-lg">
              <div className="text-2xl font-bold text-primary-300">${result.cost}</div>
              <div className="text-sm text-gray-400">Estimated Cost</div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Offset Now
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CarbonCalculator;