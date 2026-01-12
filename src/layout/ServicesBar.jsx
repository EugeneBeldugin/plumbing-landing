import { motion } from 'framer-motion';
import { FaWrench, FaShower, FaFire, FaTint } from 'react-icons/fa';
import ServiceCard from '../components/ServiceCard';

const ServicesBar = () => {
  const services = [
    { icon: <FaWrench />, title: 'Emergency Repairs' },
    { icon: <FaShower />, title: 'Drain Cleaning' },
    { icon: <FaFire />, title: 'Water Heaters' },
    { icon: <FaTint />, title: 'Leak Detection & More' }
  ];

  return (
    <section className="bg-dark/95 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesBar;