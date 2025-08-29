import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StatCard from '../components/StatCard';
import ProgressChart from '../components/ProgressChart';
import DistributionChart from '../components/DistributionChart';
import RecentTestimonials from '../components/RecentTestimonials';
import ActiveTherapists from '../components/ActiveTherapists';
import { statsCards, progressData, therapeutes, temoignages, distributionData } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simuler un chargement des données
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-lg text-gray-600">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Bienvenue et date */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Bienvenue, Admin</h1>
          <p className="text-gray-600 mt-1">Voici le résumé de votre activité</p>
        </div>
        <div className="mt-4 md:mt-0">
          <p className="text-sm font-medium text-gray-600">
            {new Date().toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <StatCard key={index} stat={stat} index={index} />
        ))}
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressChart data={progressData} />
        <DistributionChart 
          data={distributionData} 
          title="Distribution géographique" 
          subtitle="Répartition des thérapeutes par ville"
        />
      </div>

      {/* Témoignages et thérapeutes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentTestimonials temoignages={temoignages} />
        <ActiveTherapists therapeutes={therapeutes} />
      </div>

      {/* Section Action requise */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-blue-800">Actions requises</h2>
            <p className="text-blue-600 mt-1">2 témoignages à approuver • 1 abonnement à renouveler • 3 nouveaux patients à assigner</p>
          </div>
          <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-sm transition-colors font-medium">
            Traiter les actions
          </button>
        </div>
      </motion.div>

      {/* Statistiques avancées */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-white p-6 rounded-xl shadow-md"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Licences actives</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Patients Premium</span>
                <span className="text-sm font-medium">36/50</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-400 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Patients Basic</span>
                <span className="text-sm font-medium">9/20</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Thérapeutes Pro</span>
                <span className="text-sm font-medium">6/10</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-purple-400 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="bg-white p-6 rounded-xl shadow-md"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Engagement patients</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4">
                <span className="text-xl font-bold">92%</span>
              </div>
              <div>
                <p className="text-sm text-gray-800 font-medium">Taux de réponse</p>
                <p className="text-xs text-gray-500">Aux questionnaires de suivi</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-4">
                <span className="text-xl font-bold">85%</span>
              </div>
              <div>
                <p className="text-sm text-gray-800 font-medium">Satisfaction</p>
                <p className="text-xs text-gray-500">Qualité du suivi thérapeutique</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-white p-6 rounded-xl shadow-md"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Événements à venir</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-3">
              <p className="text-sm font-medium text-gray-800">Webinaire Thérapeutes</p>
              <p className="text-xs text-gray-500">12 septembre 2025 • 18:00</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-3">
              <p className="text-sm font-medium text-gray-800">Atelier Ambassadeurs</p>
              <p className="text-xs text-gray-500">15 septembre 2025 • 10:00</p>
            </div>
            <div className="border-l-4 border-green-500 pl-3">
              <p className="text-sm font-medium text-gray-800">Formation Nouveaux Patients</p>
              <p className="text-xs text-gray-500">20 septembre 2025 • 14:30</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
