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
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesBar;