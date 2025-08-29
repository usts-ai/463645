import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaCheckCircle, FaTimesCircle, FaClock } from 'react-icons/fa';
import { Temoignage } from '../types';

interface RecentTestimonialsProps {
  temoignages: Temoignage[];
}

const RecentTestimonials: React.FC<RecentTestimonialsProps> = ({ temoignages }) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approuvé':
        return <FaCheckCircle className="text-green-500" size={16} />;
      case 'Rejeté':
        return <FaTimesCircle className="text-red-500" size={16} />;
      case 'En attente':
      default:
        return <FaClock className="text-yellow-500" size={16} />;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Approuvé':
        return 'bg-green-100 text-green-800';
      case 'Rejeté':
        return 'bg-red-100 text-red-800';
      case 'En attente':
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Témoignages récents</h3>
          <p className="text-sm text-gray-500">Les derniers retours de patients</p>
        </div>
        <button className="text-sm font-medium text-blue-600 hover:underline">
          Voir tout
        </button>
      </div>

      <div className="space-y-4">
        {temoignages.map((temoignage) => (
          <motion.div
            key={temoignage.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.01 }}
            className="p-4 rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start">
              <img
                src={temoignage.patientAvatar}
                alt={temoignage.patientNom}
                className="w-10 h-10 rounded-full object-cover mr-4"
              />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-medium text-gray-900">{temoignage.patientNom}</h4>
                  <span 
                    className={`text-xs px-2 py-1 rounded-full flex items-center ${getStatusClass(temoignage.statut)}`}
                  >
                    {getStatusIcon(temoignage.statut)}
                    <span className="ml-1">{temoignage.statut}</span>
                  </span>
                </div>
                <div className="flex items-center my-1">
                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      className={index < temoignage.note ? "text-yellow-400" : "text-gray-300"}
                      size={14}
                    />
                  ))}
                  <span className="text-xs text-gray-500 ml-2">{temoignage.date}</span>
                </div>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">
                  {temoignage.contenu}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentTestimonials;
