import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
import InputTextWrapper from './InputTextWrapper';

interface Props {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const InputPasswordWrapper: React.FC<Props> = ({ value, onChange, error }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="relative">
      <InputTextWrapper
        label="Password"
        value={value}
        onChange={onChange}
        placeholder="••••••••"
        type={showPassword ? 'text' : 'password'}
        icon={<Lock className="h-5 w-5 text-gray-400" />}
        error={error}
      />
      <button
        type="button"
        onClick={toggleVisibility}
        className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
      >
        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
      </button>
    </div>
  );
};

export default InputPasswordWrapper;
