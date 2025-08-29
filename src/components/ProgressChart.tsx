import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ProgressData } from '../types';

interface ProgressChartProps {
  data: ProgressData[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-gray-800">Évolution des inscriptions</h3>
        <p className="text-sm text-gray-500">Croissance des patients et thérapeutes</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mois" stroke="#888" fontSize={12} />
          <YAxis stroke="#888" fontSize={12} />
          <Tooltip
            contentStyle={{ 
              backgroundColor: "white", 
              borderRadius: "8px", 
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              border: "none" 
            }}
          />
          <Legend wrapperStyle={{ paddingTop: 15 }} />
          <Line 
            type="monotone" 
            dataKey="patients" 
            stroke="#98FF98" 
            strokeWidth={3}
            activeDot={{ r: 8 }}
            dot={{ stroke: '#98FF98', strokeWidth: 2, r: 4, fill: "white" }}
          />
          <Line 
            type="monotone" 
            dataKey="therapeutes" 
            stroke="#ADD8E6" 
            strokeWidth={3} 
            activeDot={{ r: 8 }}
            dot={{ stroke: '#ADD8E6', strokeWidth: 2, r: 4, fill: "white" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default ProgressChart;
