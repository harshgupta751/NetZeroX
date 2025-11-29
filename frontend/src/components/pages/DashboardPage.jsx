import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import DashboardTopbar from '../layout/DashboardTopbar';
import DashboardFooter from '../layout/DashboardFooter';
import AnimatedBackground from '../ui/AnimatedBackground';
import Chatbot from '../ui/Chatbot';

const DashboardPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Comprehensive Dummy Data
  const dashboardData = {
    overview: {
      stats: [
        { label: 'Total Credits Purchased', value: '12,580', change: '+15.2%', icon: '🌿', color: 'from-green-500 to-emerald-500' },
        { label: 'Carbon Offset', value: '12,580 tCO₂', change: '+15.2%', icon: '🌍', color: 'from-blue-500 to-cyan-500' },
        { label: 'Active Projects', value: '24', change: '+3', icon: '✅', color: 'from-purple-500 to-pink-500' },
        { label: 'Total Investment', value: '$314,500', change: '+12.8%', icon: '💰', color: 'from-yellow-500 to-orange-500' },
        { label: 'Certificates', value: '15', change: '+2', icon: '🏆', color: 'from-indigo-500 to-purple-500' },
        { label: 'Pending Actions', value: '3', change: '-1', icon: '⏳', color: 'from-gray-500 to-slate-500' }
      ],
      recentActivity: [
        { id: 1, project: 'Amazon Reforestation', action: 'Credit Purchase', amount: '500 credits', date: '2024-01-15', status: 'completed', value: '$12,500' },
        { id: 2, project: 'Solar Power Initiative', action: 'Credit Purchase', amount: '300 credits', date: '2024-01-12', status: 'completed', value: '$7,500' },
        { id: 3, project: 'Ocean Cleanup', action: 'Credit Retirement', amount: '200 credits', date: '2024-01-10', status: 'completed', value: 'Certificate Issued' },
        { id: 4, project: 'Wind Energy Project', action: 'Credit Purchase', amount: '400 credits', date: '2024-01-08', status: 'pending', value: '$10,000' },
        { id: 5, project: 'Methane Capture', action: 'Project Investment', amount: '150 credits', date: '2024-01-05', status: 'completed', value: '$3,750' }
      ],
      impactMetrics: [
        { label: 'Equivalent Trees Planted', value: '62,900', icon: '🌳', description: 'Based on average tree absorption' },
        { label: 'Cars Off the Road', value: '2,716', icon: '🚗', description: 'Annual emissions equivalent' },
        { label: 'Homes Powered', value: '1,258', icon: '🏠', description: 'For one year' },
        { label: 'Flight Emissions Offset', value: '15,725', icon: '✈️', description: 'NY to London flights' }
      ]
    },
    projects: [
      { 
        id: 1, 
        name: 'Amazon Reforestation', 
        type: 'Reforestation', 
        location: 'Brazil',
        invested: 2500, 
        progress: 85, 
        impact: '625 tCO₂',
        status: 'Active',
        startDate: '2023-03-15',
        endDate: '2024-12-31',
        verification: 'Verified Carbon Standard',
        image: '🌳'
      },
      { 
        id: 2, 
        name: 'Solar Power Initiative', 
        type: 'Renewable Energy', 
        location: 'India',
        invested: 1800, 
        progress: 72, 
        impact: '450 tCO₂',
        status: 'Active',
        startDate: '2023-05-20',
        endDate: '2024-11-30',
        verification: 'Gold Standard',
        image: '☀️'
      },
      { 
        id: 3, 
        name: 'Ocean Cleanup', 
        type: 'Waste Management', 
        location: 'Pacific Ocean',
        invested: 1200, 
        progress: 65, 
        impact: '300 tCO₂',
        status: 'Active',
        startDate: '2023-07-10',
        endDate: '2024-10-15',
        verification: 'Verra',
        image: '🌊'
      },
      { 
        id: 4, 
        name: 'Wind Energy Project', 
        type: 'Renewable Energy', 
        location: 'Germany',
        invested: 3200, 
        progress: 90, 
        impact: '800 tCO₂',
        status: 'Completed',
        startDate: '2023-01-15',
        endDate: '2023-12-20',
        verification: 'Gold Standard',
        image: '💨'
      },
      { 
        id: 5, 
        name: 'Methane Capture', 
        type: 'Carbon Capture', 
        location: 'USA',
        invested: 1500, 
        progress: 78, 
        impact: '375 tCO₂',
        status: 'Active',
        startDate: '2023-04-05',
        endDate: '2024-09-30',
        verification: 'Verified Carbon Standard',
        image: '🏭'
      },
      { 
        id: 6, 
        name: 'Urban Forestry', 
        type: 'Afforestation', 
        location: 'Canada',
        invested: 900, 
        progress: 60, 
        impact: '225 tCO₂',
        status: 'Active',
        startDate: '2023-08-12',
        endDate: '2024-08-12',
        verification: 'Verra',
        image: '🏙️'
      }
    ],
    transactions: [
      { id: 'TXN-001', date: '2024-01-15', project: 'Amazon Reforestation', type: 'Purchase', credits: 500, amount: '$12,500', status: 'Completed', method: 'Bank Transfer' },
      { id: 'TXN-002', date: '2024-01-12', project: 'Solar Power Initiative', type: 'Purchase', credits: 300, amount: '$7,500', status: 'Completed', method: 'Credit Card' },
      { id: 'TXN-003', date: '2024-01-10', project: 'Ocean Cleanup', type: 'Retirement', credits: 200, amount: '-', status: 'Completed', method: 'System' },
      { id: 'TXN-004', date: '2024-01-08', project: 'Wind Energy Project', type: 'Purchase', credits: 400, amount: '$10,000', status: 'Pending', method: 'Bank Transfer' },
      { id: 'TXN-005', date: '2024-01-05', project: 'Methane Capture', type: 'Purchase', credits: 150, amount: '$3,750', status: 'Completed', method: 'Credit Card' },
      { id: 'TXN-006', date: '2023-12-28', project: 'Urban Forestry', type: 'Purchase', credits: 100, amount: '$2,500', status: 'Completed', method: 'Bank Transfer' },
      { id: 'TXN-007', date: '2023-12-20', project: 'Amazon Reforestation', type: 'Purchase', credits: 200, amount: '$5,000', status: 'Completed', method: 'Credit Card' },
      { id: 'TXN-008', date: '2023-12-15', project: 'Solar Power Initiative', type: 'Purchase', credits: 250, amount: '$6,250', status: 'Completed', method: 'Bank Transfer' },
      { id: 'TXN-009', date: '2023-12-10', project: 'Ocean Cleanup', type: 'Purchase', credits: 180, amount: '$4,500', status: 'Completed', method: 'Credit Card' },
      { id: 'TXN-010', date: '2023-12-05', project: 'Wind Energy Project', type: 'Purchase', credits: 320, amount: '$8,000', status: 'Completed', method: 'Bank Transfer' }
    ],
    certificates: [
      { 
        id: 'CZ-CERT-2024-001', 
        issueDate: '2024-01-15', 
        expires: '2025-01-15', 
        credits: 12580, 
        status: 'Active',
        project: 'Multiple Projects',
        verification: 'Blockchain Verified',
        downloadUrl: '#'
      },
      { 
        id: 'CZ-CERT-2023-004', 
        issueDate: '2023-12-01', 
        expires: '2024-12-01', 
        credits: 9850, 
        status: 'Active',
        project: 'Wind Energy Project',
        verification: 'Gold Standard',
        downloadUrl: '#'
      },
      { 
        id: 'CZ-CERT-2023-003', 
        issueDate: '2023-09-15', 
        expires: '2024-09-15', 
        credits: 7520, 
        status: 'Active',
        project: 'Solar Power Initiative',
        verification: 'Verified Carbon Standard',
        downloadUrl: '#'
      },
      { 
        id: 'CZ-CERT-2023-002', 
        issueDate: '2023-06-20', 
        expires: '2024-06-20', 
        credits: 5200, 
        status: 'Active',
        project: 'Amazon Reforestation',
        verification: 'Verra',
        downloadUrl: '#'
      },
      { 
        id: 'CZ-CERT-2023-001', 
        issueDate: '2023-03-10', 
        expires: '2024-03-10', 
        credits: 2850, 
        status: 'Expired',
        project: 'Ocean Cleanup',
        verification: 'Gold Standard',
        downloadUrl: '#'
      }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <div className="min-h-screen bg-dark-100">
      <AnimatedBackground />
      <DashboardTopbar />
      
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-primary-400 to-green-300 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-gray-400">
                  Welcome back, {user?.name || 'User'}! Here's your carbon offset overview.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="mt-4 md:mt-0 flex gap-3"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
                >
                  Download Report
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-colors"
                >
                  Add Funds
                </motion.button>
              </motion.div>
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8 border-b border-dark-300"
          >
            <div className="flex space-x-8 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: '📊' },
                { id: 'projects', label: 'Projects', icon: '🌿' },
                { id: 'transactions', label: 'Transactions', icon: '💳' },
                { id: 'certificates', label: 'Certificates', icon: '🏆' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 pb-4 px-1 font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-primary-400 border-b-2 border-primary-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  <span className="text-lg">{tab.icon}</span>
                  <span className="font-semibold">{tab.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Dashboard Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <OverviewTab 
                data={dashboardData.overview} 
                variants={{ containerVariants, itemVariants, cardVariants }} 
              />
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <ProjectsTab 
                data={dashboardData.projects} 
                variants={{ containerVariants, itemVariants, cardVariants }} 
              />
            )}

            {/* Transactions Tab */}
            {activeTab === 'transactions' && (
              <TransactionsTab 
                data={dashboardData.transactions} 
                variants={{ containerVariants, itemVariants, cardVariants }} 
              />
            )}

            {/* Certificates Tab */}
            {activeTab === 'certificates' && (
              <CertificatesTab 
                data={dashboardData.certificates} 
                variants={{ containerVariants, itemVariants, cardVariants }} 
              />
            )}
          </motion.div>
        </div>
      </div>
          <Chatbot/>
      <DashboardFooter />
    </div>
  );
};

// Overview Tab Component
const OverviewTab = ({ data, variants }) => {
  const { containerVariants, itemVariants, cardVariants } = variants;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl border border-primary-800 hover-lift group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-xl text-white">{stat.icon}</span>
              </div>
              <div className={`text-sm font-semibold ${
                stat.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
              }`}>
                {stat.change}
              </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <motion.div
          variants={itemVariants}
          className="xl:col-span-2 bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl border border-primary-800"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {data.recentActivity.map((activity) => (
              <motion.div
                key={activity.id}
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                className="flex items-center justify-between p-4 bg-dark-300 rounded-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    activity.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
                  }`} />
                  <div>
                    <div className="text-white font-medium">{activity.project}</div>
                    <div className="text-gray-400 text-sm">{activity.action} • {activity.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-primary-400 font-semibold">{activity.amount}</div>
                  <div className="text-gray-400 text-sm">{activity.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Impact Visualization */}
        <motion.div
          variants={itemVariants}
          className="bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl border border-primary-800"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Environmental Impact</h3>
          <div className="space-y-6">
            {data.impactMetrics.map((impact, index) => (
              <motion.div
                key={impact.label}
                variants={cardVariants}
                whileHover={{ scale: 1.02 }}
                className="flex items-center justify-between p-4 bg-dark-300 rounded-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">{impact.icon}</div>
                  <div>
                    <div className="text-white font-medium">{impact.label}</div>
                    <div className="text-gray-400 text-sm">{impact.description}</div>
                  </div>
                </div>
                <div className="text-primary-400 font-bold text-lg">{impact.value}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Projects Tab Component
const ProjectsTab = ({ data, variants }) => {
  const { containerVariants, itemVariants, cardVariants } = variants;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Your Carbon Projects</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
        >
          Explore New Projects
        </motion.button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {data.map((project) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-dark-200/80 backdrop-blur-sm p-6 rounded-2xl border border-primary-800 hover-lift group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{project.name}</h3>
                  <p className="text-gray-400 text-sm">{project.type} • {project.location}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                project.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
              }`}>
                {project.status}
              </span>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Project Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-dark-300 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
              <div>
                <div className="text-gray-400">Invested</div>
                <div className="text-white font-semibold">{project.invested} credits</div>
              </div>
              <div>
                <div className="text-gray-400">Impact</div>
                <div className="text-primary-400 font-semibold">{project.impact}</div>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-gray-400">
              <span>Verified: {project.verification}</span>
              <span>Ends: {project.endDate}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// Transactions Tab Component
const TransactionsTab = ({ data, variants }) => {
  const { containerVariants, itemVariants } = variants;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Transaction History</h2>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-colors"
          >
            Export CSV
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
          >
            Filter
          </motion.button>
        </div>
      </div>

      <div className="bg-dark-200/80 backdrop-blur-sm rounded-2xl border border-primary-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary-800">
                <th className="text-left p-4 text-gray-400 font-semibold">Transaction ID</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Date</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Project</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Type</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Credits</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Amount</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Status</th>
                <th className="text-left p-4 text-gray-400 font-semibold">Method</th>
              </tr>
            </thead>
            <tbody>
              {data.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  variants={itemVariants}
                  className="border-b border-dark-300 hover:bg-dark-300/50 transition-colors"
                >
                  <td className="p-4 text-white font-mono text-sm">{transaction.id}</td>
                  <td className="p-4 text-gray-300">{transaction.date}</td>
                  <td className="p-4 text-white">{transaction.project}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.type === 'Purchase' 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : 'bg-green-500/20 text-green-400'
                    }`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="p-4 text-primary-400 font-semibold">{transaction.credits}</td>
                  <td className="p-4 text-white">{transaction.amount}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.status === 'Completed' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {transaction.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-300">{transaction.method}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-between items-center mt-6"
      >
        <div className="text-gray-400 text-sm">
          Showing 1-10 of {data.length} transactions
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 bg-dark-300 text-gray-400 rounded-lg hover:bg-primary-600 hover:text-white transition-colors">
            Previous
          </button>
          <button className="px-3 py-2 bg-primary-600 text-white rounded-lg">1</button>
          <button className="px-3 py-2 bg-dark-300 text-gray-400 rounded-lg hover:bg-primary-600 hover:text-white transition-colors">
            2
          </button>
          <button className="px-3 py-2 bg-dark-300 text-gray-400 rounded-lg hover:bg-primary-600 hover:text-white transition-colors">
            Next
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Certificates Tab Component
const CertificatesTab = ({ data, variants }) => {
  const { containerVariants, itemVariants, cardVariants } = variants;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Your Certificates</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
        >
          Request New Certificate
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {data.map((certificate, index) => (
          <motion.div
            key={certificate.id}
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-gradient-to-br from-primary-900/30 to-green-900/30 p-6 rounded-3xl border border-primary-800 hover-lift"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Carbon Neutral Certificate</h3>
                <p className="text-gray-300">Certificate ID: {certificate.id}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                certificate.status === 'Active' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-gray-500/20 text-gray-400'
              }`}>
                {certificate.status}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="text-sm text-gray-400">Issue Date</div>
                <div className="text-white font-semibold">{certificate.issueDate}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400">Expires</div>
                <div className="text-white font-semibold">{certificate.expires}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400">Credits</div>
                <div className="text-primary-400 font-bold text-lg">{certificate.credits.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400">Project</div>
                <div className="text-white font-semibold">{certificate.project}</div>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-400">
                Verified: {certificate.verification}
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  Download PDF
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 border-2 border-primary-600 text-primary-400 hover:bg-primary-600 hover:text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  Share
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default DashboardPage;