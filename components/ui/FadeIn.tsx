import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface FadeInProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  fullWidth?: boolean;
}

export const FadeIn: React.FC<FadeInProps> = ({ 
  children, 
  delay = 0, 
  direction = 'up', 
  fullWidth = false,
  className = "",
  ...props 
}) => {
  const getVariants = () => {
    const distance = 40;
    const variants = {
      hidden: { opacity: 0, x: 0, y: 0 },
      visible: { 
        opacity: 1, 
        x: 0, 
        y: 0,
        transition: { 
          duration: 0.8, 
          ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier for elegance
          delay: delay 
        } 
      },
    };

    if (direction === 'up') variants.hidden.y = distance;
    if (direction === 'down') variants.hidden.y = -distance;
    if (direction === 'left') variants.hidden.x = distance;
    if (direction === 'right') variants.hidden.x = -distance;

    return variants;
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={getVariants()}
      className={`${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};