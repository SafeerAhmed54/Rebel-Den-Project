const Button = ({ 
  children, 
  onClick, 
  variant = 'default', 
  icon, 
  className = '',
  disabled = false,
  type = 'button'
}) => {
  const variants = {
    default: 'text-gray-200 hover:bg-gray-700 hover:text-white rounded-lg',
    active: 'bg-gray-800 text-white shadow-lg transform scale-105 rounded-lg',
    danger: 'text-red-500 hover:bg-red-900 hover:text-red-900 bg-white rounded-full',
    primary: 'bg-blue-600 text-white hover:bg-blue-700 rounded-lg shadow-md',
    secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 rounded-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 font-semibold transform hover:scale-[1.02] active:scale-95 ${variants[variant]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed bg-gray-400 hover:bg-gray-400 hover:scale-100' : ''
      }`}
    >
      {icon && <span className="text-xl transition-transform duration-200 group-hover:rotate-12">{icon}</span>}
      <span className="font-medium">{children}</span>
    </button>
  );
};

export default Button;
