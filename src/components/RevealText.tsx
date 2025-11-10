'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface RevealTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  splitBy?: 'characters' | 'words';
  effect?: 'reveal' | 'typewriter' | 'wave' | 'bounce' | 'glitch';
}

const RevealText = ({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  stagger = 0.05,
  direction = 'up',
  splitBy = 'characters',
  effect = 'reveal'
}: RevealTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const getInitialProps = () => {
    const baseProps = { opacity: 0 };
    
    switch (effect) {
      case 'reveal':
        return {
          ...baseProps,
          y: direction === 'up' ? 20 : direction === 'down' ? -20 : 0,
          x: direction === 'left' ? 20 : direction === 'right' ? -20 : 0
        };
      case 'typewriter':
        return { ...baseProps, width: 0 };
      case 'wave':
        return { ...baseProps, y: 20, rotate: 5 };
      case 'bounce':
        return { ...baseProps, y: 30, scale: 0.8 };
      case 'glitch':
        return { ...baseProps, x: -10, skewX: 5 };
      default:
        return baseProps;
    }
  };

  const getAnimateProps = () => {
    const baseProps = { opacity: 1 };
    
    switch (effect) {
      case 'reveal':
        return { ...baseProps, y: 0, x: 0 };
      case 'typewriter':
        return { ...baseProps, width: 'auto' };
      case 'wave':
        return { ...baseProps, y: 0, rotate: 0 };
      case 'bounce':
        return { ...baseProps, y: 0, scale: 1 };
      case 'glitch':
        return { ...baseProps, x: 0, skewX: 0 };
      default:
        return baseProps;
    }
  };

  const getTransition = (index: number) => {
    const baseTransition = {
      duration,
      delay: delay + (index * stagger),
      ease: [0.25, 0.46, 0.45, 0.94] as const
    };

    switch (effect) {
      case 'bounce':
        return {
          ...baseTransition,
          type: 'spring' as const,
          stiffness: 100,
          damping: 10
        };
      case 'wave':
        return {
          ...baseTransition,
          type: 'spring' as const,
          stiffness: 200,
          damping: 20
        };
      default:
        return baseTransition;
    }
  };

  // Split text into characters or words
  const splitText = (text: string) => {
    if (splitBy === 'characters') {
      return text.split('').map((char, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={getInitialProps()}
          animate={isInView ? getAnimateProps() : {}}
          transition={getTransition(index)}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ));
    } else {
      return text.split(' ').map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2"
          initial={getInitialProps()}
          animate={isInView ? getAnimateProps() : {}}
          transition={getTransition(index)}
        >
          {word}
        </motion.span>
      ));
    }
  };

  return (
    <div ref={ref} className={className}>
      {typeof children === 'string' ? splitText(children) : children}
    </div>
  );
};

export default RevealText;
