import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhone, FaBars, FaTimes } from 'react-icons/fa';
import Logo from '../components/Logo';
import Navigation from '../components/Navigation';
import Button from '../components/Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-t from-slate-900 to-slate-800 text-white py-4 sticky top-0 z-50 shadow-lg"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Logo/>
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:flex items-center gap-8"
          >
            <Navigation/>

            {/* Phone */}
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-b from-slate-700 to-slate-800 p-3 rounded-full shadow-lg hover:scale-110 transition-transform">
                <FaPhone className="text-white text-lg"/>
              </div>
              <div>
                <p className="text-xs text-gray-400">24/7 Emergency Call</p>
                <a href="tel:123-456-7890" className="font-bold hover:text-secondary transition">
                  123-456-7890
                </a>
              </div>
            </div>

            {/* CTA Button */}
            <Button variant="secondary">GET A QUOTE</Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:hidden text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <FaTimes/> : <FaBars/>}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-4 pb-4 overflow-hidden"
            >
              <Navigation mobile/>
              <div className="flex flex-col gap-4 mt-4">
                <a href="tel:123-456-7890" className="flex items-center gap-2 hover:text-secondary transition">
                  <FaPhone className="text-secondary"/>
                  <span>123-456-7890</span>
                </a>
                <Button variant="secondary" className="w-full">
                  GET A QUOTE
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;