import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaBell, FaQuestionCircle } from 'react-icons/fa';

const Header: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const notifications = [
    {
      id: 1,
      title: 'Nouveau témoignage',
      message: 'Thomas Laurent a laissé un témoignage',
      time: 'Il y a 10 minutes',
      unread: true,
    },
    {
      id: 2,
      title: 'Nouveau thérapeute',
      message: 'Dr. Christine Dupont a rejoint la plateforme',
      time: 'Il y a 2 heures',
      unread: true,
    },
    {
      id: 3,
      title: 'Paiement reçu',
      message: 'Abonnement renouvelé pour 3 patients',
      time: 'Il y a 1 jour',
      unread: false,
    },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`bg-white py-4 px-6 flex items-center justify-between ${
        scrolled ? 'shadow-md' : ''
      } sticky top-0 z-10 transition-shadow duration-300`}
    >
      <div className="flex items-center">
        <h1 className="text-xl font-bold text-gray-800 md:block hidden">Tableau de bord</h1>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Rechercher..."
            className="py-2 pl-10 pr-4 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white w-64 transition-all"
          />
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
        </div>
        
        <div className="relative">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <FaBell size={18} />
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              2
            </span>
          </motion.button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg overflow-hidden z-50 border border-gray-200"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">Notifications</h3>
                    <button className="text-xs text-blue-600 hover:underline">
                      Tout marquer comme lu
                    </button>
                  </div>
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                        notification.unread ? 'bg-blue-50' : ''
                      }`}
                    >
                      <div className="flex items-start">
                        {notification.unread && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-2"></div>
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-gray-600 text-xs mt-1">
                            {notification.message}
                          </p>
                          <p className="text-gray-400 text-xs mt-1">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="p-3 border-t border-gray-100 bg-gray-50">
                  <button className="w-full text-center text-sm text-blue-600 hover:underline">
                    Voir toutes les notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors"
        >
          <FaQuestionCircle size={18} />
        </motion.button>

        <div className="h-8 border-r border-gray-300 mx-2 hidden md:block"></div>

        <div className="flex items-center space-x-3">
          <div className="hidden md:block">
            <p className="font-medium text-sm text-gray-800">Admin Weavy</p>
            <p className="text-xs text-gray-500">Administrateur</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white">
            <span className="font-bold">A</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
