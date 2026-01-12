const Button = ({ children, variant = 'primary', size = 'md', onClick, className = '' }) => {
  const baseStyles = 'font-bold rounded-xs transition-all duration-300 hover:scale-105 hover:shadow-lg uppercase cursor-pointer';

  const variants = {
    primary: 'bg-gradient-to-t from-blue-700 to-blue-500 text-white hover:from-blue-800 hover:to-blue-600 shadow-md',
    secondary: 'bg-gradient-to-t from-orange-600 to-orange-400 text-white hover:from-orange-700 hover:to-orange-500 shadow-md'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-lg',
    lg: 'px-8 py-4 text-xl'
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;