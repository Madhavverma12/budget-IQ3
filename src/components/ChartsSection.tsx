import React from 'react';
import { motion } from 'framer-motion';
import IncomeExpenseChart from './charts/IncomeExpenseChart';
import CategoryChart from './charts/CategoryChart';
import TrendChart from './charts/TrendChart';

const ChartsSection: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="space-y-8"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Analytics</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <IncomeExpenseChart />
        <CategoryChart />
      </div>
      
      <div className="grid grid-cols-1 gap-8">
        <TrendChart />
      </div>
    </motion.div>
  );
};

export default ChartsSection;