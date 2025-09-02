import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useData } from '../context/DataContext';

const FinanceCards: React.FC = () => {
  const { totalIncome, totalExpenses, balance } = useData();

  const cards = [
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: TrendingUp,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      textColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'Total Expenses',
      amount: totalExpenses,
      icon: TrendingDown,
      color: 'from-red-500 to-pink-600',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      textColor: 'text-red-600 dark:text-red-400',
    },
    {
      title: 'Balance',
      amount: balance,
      icon: DollarSign,
      color: 'from-blue-500 to-purple-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400',
    },
  ];

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency', 
      currency: 'INR',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="relative overflow-hidden"
        >
          <div className={`${card.bgColor} rounded-2xl p-6 border border-white/20 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${card.color} rounded-xl flex items-center justify-center`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.color}`}
              />
            </div>

            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
              {card.title}
            </h3>

            <motion.p
              key={card.amount}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`text-2xl md:text-3xl font-bold ${card.textColor}`}
            >
              {formatAmount(card.amount)}
            </motion.p>

            {/* Decorative gradient overlay */}
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-r ${card.color} opacity-5 rounded-full -mr-10 -mt-10`} />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FinanceCards;