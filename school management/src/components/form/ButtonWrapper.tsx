import React from 'react';

interface Props {
  children: React.ReactNode;
  type?: 'button' | 'submit';
  onClick?: () => void;
}

const ButtonWrapper: React.FC<Props> = ({ children, type = 'button', onClick }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full bg-blue-600 text-white py-3 px-4 rounded-md text-sm font-medium shadow hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
    >
      {children}
    </button>
  );
};

export default ButtonWrapper;
