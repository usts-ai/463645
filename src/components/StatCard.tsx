import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaUserMd, FaCommentDots, FaStar, FaArrowUp } from 'react-icons/fa';
import { StatCard as StatCardType } from '../types';

interface StatCardProps {
  stat: StatCardType;
  index: number;
}

const iconComponents: { [key: string]: React.ElementType } = {
  FaUsers,
  FaUserMd,
  FaCommentDots,
  FaStar,
};

const StatCard: React.FC<StatCardProps> = ({ stat, index }) => {
  const Icon = iconComponents[stat.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className={`relative overflow-hidden rounded-xl shadow-lg ${stat.color} p-6 text-white`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-white/80 text-sm font-medium mb-1">{stat.title}</p>
          <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
          {stat.increase !== undefined && (
            <div className="flex items-center text-white/90">
              <FaArrowUp className="mr-1" size={12} />
              <span className="text-sm font-medium">+{stat.increase} {stat.period}</span>
            </div>
          )}
        </div>
        <div className="bg-white/20 p-3 rounded-full">
          {Icon && <Icon className="text-white" size={24} />}
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10"></div>
      <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-white/10"></div>
    </motion.div>
  );
};

export default StatCard;
