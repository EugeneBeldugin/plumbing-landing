const ServiceCard = ({ icon, title }) => {
  return (
    <div className="flex flex-col items-center gap-4 p-6 hover:scale-105 transition-transform duration-300 cursor-pointer group">
      <div className="text-6xl text-blue-400 group-hover:text-secondary transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-white font-bold text-lg text-center">
        {title}
      </h3>
    </div>
  );
};

export default ServiceCard;