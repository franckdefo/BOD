import React from 'react';

interface InputTextWrapperProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  error?: string;
  type?: string;
}

const InputTextWrapper: React.FC<InputTextWrapperProps> = ({
  label,
  value,
  onChange,
  placeholder,
  icon,
  error,
  type = 'text',
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="relative">
        {icon && <div className="absolute inset-y-0 left-0 pl-3 flex items-center">{icon}</div>}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full pl-10 pr-4 py-2 border ${
            error ? 'border-red-500' : 'border-gray-300'
          } rounded-md focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 transition ease-in-out`}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default InputTextWrapper;
