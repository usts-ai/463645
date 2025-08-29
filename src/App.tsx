import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './App.css';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

function App() {
  useEffect(() => {
    // Ajouter les styles Tailwind dynamiquement pour s'assurer qu'ils sont chargés
    document.body.classList.add('bg-gray-50');
    document.body.classList.add('antialiased');
    document.body.classList.add('text-gray-900');
    
    // Nettoyer les classes lors du démontage du composant
    return () => {
      document.body.classList.remove('bg-gray-50');
      document.body.classList.remove('antialiased');
      document.body.classList.remove('text-gray-900');
    };
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Layout>
        <Dashboard />
      </Layout>
    </motion.div>
  );
}

export default App;

export default App;
