import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`bg-surface-container-lowest rounded-xl border border-outline-variant p-8 transition-all duration-300 ${
        hoverable
          ? 'hover:shadow-[0px_6px_12px_rgba(15,23,42,0.08)] hover:-translate-y-0.5'
          : 'shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.05)]'
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
