import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Welcome() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#1B1B1B] to-[#2A2A2A]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-5xl font-bold mb-8 text-orange-400 drop-shadow-lg">
          Welcome to BudgetBuddy 💸
        </h1>
        <p className="text-lg mb-8 text-gray-300">
          Track your expenses and income with a futuristic dashboard.
        </p>
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(255, 165, 0, 0.8)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-orange-500 text-black font-semibold rounded-full shadow-lg hover:bg-orange-400 transition-all duration-300"
          >
            Get Started
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}

export default Welcome;