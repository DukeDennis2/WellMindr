import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const baseStyle =
    'w-full py-4 text-lg font-semibold rounded-lg transition-colors duration-200';
  
  const primaryStyle =
    'bg-gray-800 text-white hover:bg-gray-700';

  return (
    <button
      className={`${baseStyle} ${primaryStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};