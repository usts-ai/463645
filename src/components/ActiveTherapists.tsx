import React from 'react';
import { motion } from 'framer-motion';
import { Therapeute } from '../types';
import { FaStar, FaUserCheck } from 'react-icons/fa';

interface ActiveTherapistsProps {
  therapeutes: Therapeute[];
}

const ActiveTherapists: React.FC<ActiveTherapistsProps> = ({ therapeutes }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white p-6 rounded-xl shadow-md h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Thérapeutes actifs</h3>
          <p className="text-sm text-gray-500">Professionnels disponibles</p>
        </div>
        <button className="text-sm font-medium text-blue-600 hover:underline">
          Voir tout
        </button>
      </div>

      <div className="space-y-4">
        {therapeutes
          .filter(t => t.disponible)
          .map((therapeute, index) => (
            <motion.div
              key={therapeute.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.01,
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
              }}
              className="p-3 rounded-lg border border-gray-100 hover:shadow-md transition-all"
            >
              <div className="flex items-center">
                <img
                  src={therapeute.avatar}
                  alt={`${therapeute.prenom} ${therapeute.nom}`}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-gray-900">Dr. {therapeute.prenom} {therapeute.nom}</h4>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center">
                      <FaUserCheck className="mr-1" size={10} />
                      <span>Disponible</span>
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{therapeute.specialite} • {therapeute.ville}</p>
                  <div className="flex items-center mt-1">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          size={12} 
                          className={i < Math.floor(therapeute.notation) ? "text-yellow-400" : "text-gray-300"} 
                        />
                      ))}
                    </div>
                    <span className="text-xs ml-2 text-gray-500">
                      {therapeute.notation.toFixed(1)}
                    </span>
                    <span className="text-xs ml-2 text-gray-500">
                      ({therapeute.temoignagesRecus} témoignages)
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
      </div>
    </motion.div>
  );
};

export default ActiveTherapists;
