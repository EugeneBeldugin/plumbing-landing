import { FaWater } from 'react-icons/fa';

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-gradient-to-b from-blue-200 to-blue-400 p-2 rounded-lg shadow-lg">
        <FaWater className="text-white text-2xl" />
      </div>
      <div>
        <span className="text-3xl font-bold">PLUMBING </span>
        <span className="text-3xl font-bold bg-gradient-to-b from-blue-200 to-blue-400 bg-clip-text text-transparent">
          SERVICES
        </span>
      </div>
    </div>
  );
};

export default Logo;