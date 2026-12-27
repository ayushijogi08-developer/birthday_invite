import React from 'react';

export interface GoldTextProps {
  children: React.ReactNode;
  variant?: 'onDark' | 'onLight';
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
}

export const GoldText: React.FC<GoldTextProps> = ({
  children,
  variant = 'onDark',
  as: Tag = 'span',
  className = '',
}) => {
  const foilClass = variant === 'onLight' ? 'gold-foil-light' : 'gold-foil-dark';
  return <Tag className={`${foilClass} ${className}`}>{children}</Tag>;
};
