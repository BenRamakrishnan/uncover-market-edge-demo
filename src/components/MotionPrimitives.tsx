import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

export const MARKET_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealBlockProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  style,
  ...rest
}) => {
  return (
    <motion.div
      initial={{ opacity: 0.92, y: 20, scale: 0.988 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.48, delay, ease: MARKET_EASE }}
      style={style}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className,
  style,
  ...rest
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
          },
        },
      }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<HTMLMotionProps<'div'>> = ({
  children,
  className,
  style,
  ...rest
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0.9, y: 22, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.42, ease: MARKET_EASE },
        },
      }}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
