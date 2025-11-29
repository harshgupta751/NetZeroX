import React from 'react';
import { Zap } from 'lucide-react';

const StatCard = ({ stat, index }) => {
  return (
    <div
      className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-emerald-700/30 hover:border-emerald-500 transition-all transform hover:scale-105 shadow-2xl animate-fadeIn"
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-emerald-400">{stat.icon}</div>
        <Zap className="w-6 h-6 text-yellow-500 animate-pulse" />
      </div>
      <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
      <div className="text-gray-400 text-sm">{stat.unit}</div>
      <div className="text-emerald-400 font-semibold mt-2">{stat.label}</div>
    </div>
  );
};

export default StatCard;