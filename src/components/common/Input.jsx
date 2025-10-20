/**
 * Input Component
 * Premium styled input field
 */
const Input = ({ 
  type = 'text',
  value,
  onChange,
  placeholder,
  label,
  error,
  icon: Icon,
  required = false,
  disabled = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Icon size={20} />
          </div>
        )}
        
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`
            w-full 
            px-4 py-3 
            ${Icon ? 'pl-11' : ''}
            bg-gray-50 
            border border-gray-200 
            rounded-lg 
            focus:outline-none 
            focus:ring-2 
            focus:ring-teal-300 
            focus:border-transparent 
            transition-all duration-200
            disabled:opacity-50 
            disabled:cursor-not-allowed
            ${error ? 'border-red-400 focus:ring-red-300' : ''}
          `}
          {...props}
        />
      </div>
      
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Input;
