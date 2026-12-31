import React from 'react';
import { motion } from 'framer-motion';

export const MARKET_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const RevealBlock: React.FC<RevealProps> = ({ children, delay = 0, className, style }) => {
  return (
    <motion.div
      initial={{ opacity: 0.01, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, delay, ease: MARKET_EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({ children, className, style }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.055,
          },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string; style?: React.CSSProperties }> = ({
  children,
  className,
  style,
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.01, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.36, ease: MARKET_EASE },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};
