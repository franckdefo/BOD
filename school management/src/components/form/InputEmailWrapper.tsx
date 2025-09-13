import React from 'react';
import { Mail } from 'lucide-react';
import InputTextWrapper from './InputTextWrapper';

interface Props {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const InputEmailWrapper: React.FC<Props> = ({ value, onChange, error }) => {
  return (
    <InputTextWrapper
      label="Email"
      value={value}
      onChange={onChange}
      placeholder="you@example.com"
      type="email"
      icon={<Mail className="h-5 w-5 text-gray-400" />}
      error={error}
    />
  );
};

export default InputEmailWrapper;
