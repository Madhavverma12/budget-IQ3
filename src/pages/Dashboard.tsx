import React from 'react';
import { motion } from 'framer-motion';
import FinanceCards from '../components/FinanceCards';
import ChartsSection from '../components/ChartsSection';

const Dashboard: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-teal-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Financial Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your financial journey with intelligent insights
        </p>
      </motion.div>

      <FinanceCards />
      <ChartsSection />
    </motion.div>
  );
};

export default Dashboard;