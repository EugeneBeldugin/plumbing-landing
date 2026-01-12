import { motion } from 'framer-motion';
import { FaPhone } from 'react-icons/fa';
import Button from '../components/Button';

const Hero = () => {
  return (
    <section
      className="relative min-h-[600px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/src/assets/images/background.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          {/* Water animation effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <div className="inline-block">
              <div className="w-16 h-16 bg-primary/30 rounded-full animate-pulse"></div>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight"
          >
            Reliable Plumbing
            <br />
            <span className="text-white">Services</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-200 mb-8"
          >
            Your Trusted Local Plumber
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="primary" size="lg">
              REQUEST SERVICE
            </Button>

            <Button variant="primary" size="lg" className="relative from-slate-950 to-slate-900 hover:from-slate-900 hover:to-slate-800">
              <p className="text-xs text-gray-300 absolute top-2 left-1/2 -translate-x-1/2">
                CALL NOW
              </p>
              <div className="flex items-center gap-2">
                <FaPhone className="text-secondary text-xl"/>
                <p className="text-xl">123-456-7890</p>
              </div>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;