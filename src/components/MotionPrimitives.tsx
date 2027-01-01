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
      initial={{ opacity: 1, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.38, delay, ease: MARKET_EASE }}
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
      initial="visible"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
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
        hidden: { opacity: 1, y: 8 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.32, ease: MARKET_EASE },
        },
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};
