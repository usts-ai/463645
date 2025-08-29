import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaUsers, FaUserMd, FaCommentDots, FaIdCard, FaStar, FaCalendarAlt, FaCog, FaBars, FaTimes } from 'react-icons/fa';
import { sidebarItems } from '../data/mockData';

const iconComponents: { [key: string]: React.ElementType } = {
  FaHome, 
  FaUsers, 
  FaUserMd, 
  FaCommentDots, 
  FaIdCard, 
  FaStar, 
  FaCalendarAlt, 
  FaCog,
};

const Sidebar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeId, setActiveId] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleToggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  const handleToggleMobile = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const handleItemClick = (id: string) => {
    setActiveId(id);
    if (window.innerWidth < 768) {
      setIsMobileOpen(false);
    }
  };

  const sidebarVariants = {
    expanded: { width: '240px' },
    collapsed: { width: '80px' },
  };

  const mobileSidebarVariants = {
    open: { x: 0 },
    closed: { x: '-100%' },
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        className="md:hidden fixed top-4 left-4 z-30 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-md text-blue-600"
        onClick={handleToggleMobile}
        aria-label="Toggle Menu"
      >
        {isMobileOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <motion.div 
        className="fixed top-0 left-0 h-full bg-white shadow-2xl z-20 md:hidden"
        initial="closed"
        animate={isMobileOpen ? "open" : "closed"}
        variants={mobileSidebarVariants}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
      >
        <div className="flex flex-col h-full">
          <div className="p-5 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-blue-600">Weavy.life</h2>
              <button 
                onClick={() => setIsMobileOpen(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                <FaTimes size={20} />
              </button>
            </div>
          </div>
          <div className="py-4 flex-1 overflow-y-auto">
            <ul>
              {sidebarItems.map((item) => {
                const Icon = iconComponents[item.icon];
                return (
                  <li key={item.id} className="mb-1">
                    <button
                      onClick={() => handleItemClick(item.id)}
                      className={`flex items-center w-full py-3 px-5 transition-all ${
                        activeId === item.id
                          ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center w-full">
                        {Icon && <Icon className="mr-3" size={18} />}
                        <span className="font-medium">{item.title}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="p-5 border-t border-gray-100">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                <span className="font-bold">A</span>
              </div>
              <div className="ml-3">
                <p className="font-medium text-gray-800">Admin Weavy</p>
                <p className="text-sm text-gray-500">admin@weavy.life</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Desktop Sidebar */}
      <motion.div
        className="hidden md:flex h-screen fixed left-0 top-0 flex-col bg-white border-r border-gray-200 z-10"
        variants={sidebarVariants}
        initial="expanded"
        animate={isExpanded ? "expanded" : "collapsed"}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          {isExpanded ? (
            <h2 className="text-xl font-bold text-blue-600">Weavy.life</h2>
          ) : (
            <h2 className="text-xl font-bold text-blue-600">W</h2>
          )}
          <button
            onClick={handleToggleSidebar}
            className="text-gray-500 hover:text-gray-800 p-1 rounded-md hover:bg-gray-100"
          >
            <FaBars size={16} />
          </button>
        </div>
        
        <div className="py-4 flex-1 overflow-y-auto">
          <ul>
            {sidebarItems.map((item) => {
              const Icon = iconComponents[item.icon];
              return (
                <li key={item.id} className="mb-1 px-3">
                  <button
                    onClick={() => handleItemClick(item.id)}
                    className={`flex items-center w-full p-3 rounded-lg transition-all ${
                      activeId === item.id
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {Icon && <Icon className={isExpanded ? "mr-3" : ""} size={18} />}
                    {isExpanded && <span className="font-medium">{item.title}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
              <span className="font-bold">A</span>
            </div>
            {isExpanded && (
              <div className="ml-3">
                <p className="font-medium text-gray-800">Admin Weavy</p>
                <p className="text-sm text-gray-500">admin@weavy.life</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
