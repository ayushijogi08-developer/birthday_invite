import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface OrnamentDividerProps {
  variant?: 'onDark' | 'onLight';
  className?: string;
}

export const OrnamentDivider: React.FC<OrnamentDividerProps> = ({
  variant = 'onDark',
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const strokeColor = variant === 'onLight' ? '#9C7422' : '#E8C872';

  return (
    <div
      aria-hidden="true"
      className={`my-5 flex items-center justify-center ${className}`}
    >
      <svg
        width="220"
        height="24"
        viewBox="0 0 220 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Left line drawing outward from center */}
        <motion.path
          d="M100 12 H12"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: shouldReduceMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        />
        {/* Right line drawing outward from center */}
        <motion.path
          d="M120 12 H208"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={{ pathLength: shouldReduceMotion ? 1 : 0, opacity: shouldReduceMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        />
        {/* Center diamond star */}
        <motion.path
          d="M110 3 L113.2 9.2 L119 12 L113.2 14.8 L110 21 L106.8 14.8 L101 12 L106.8 9.2 Z"
          stroke={strokeColor}
          strokeWidth="0.9"
          fill={strokeColor}
          fillOpacity="0.22"
          initial={{ scale: shouldReduceMotion ? 1 : 0.4, opacity: shouldReduceMotion ? 1 : 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{ transformOrigin: '110px 12px' }}
        />
        {/* End dots */}
        <motion.circle
          cx="8"
          cy="12"
          r="1.5"
          fill={strokeColor}
          initial={{ opacity: shouldReduceMotion ? 0.8 : 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.55 }}
        />
        <motion.circle
          cx="212"
          cy="12"
          r="1.5"
          fill={strokeColor}
          initial={{ opacity: shouldReduceMotion ? 0.8 : 0 }}
          whileInView={{ opacity: 0.8 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.55 }}
        />
      </svg>
    </div>
  );
};
