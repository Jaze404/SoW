'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  splitBy?: 'characters' | 'words';
  animation?: 'fade' | 'slide' | 'scale' | 'rotate' | 'blur';
}

const AnimatedText = ({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  stagger = 0.05,
  direction = 'up',
  splitBy = 'characters',
  animation = 'fade'
}: AnimatedTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const getInitialProps = () => {
    const baseProps = { opacity: 0 };
    
    switch (animation) {
      case 'slide':
        return {
          ...baseProps,
          y: direction === 'up' ? 20 : direction === 'down' ? -20 : 0,
          x: direction === 'left' ? 20 : direction === 'right' ? -20 : 0
        };
      case 'scale':
        return { ...baseProps, scale: 0.8 };
      case 'rotate':
        return { ...baseProps, rotate: 5 };
      case 'blur':
        return { ...baseProps, filter: 'blur(10px)' };
      default:
        return baseProps;
    }
  };

  const getAnimateProps = () => {
    const baseProps = { opacity: 1 };
    
    switch (animation) {
      case 'slide':
        return { ...baseProps, y: 0, x: 0 };
      case 'scale':
        return { ...baseProps, scale: 1 };
      case 'rotate':
        return { ...baseProps, rotate: 0 };
      case 'blur':
        return { ...baseProps, filter: 'blur(0px)' };
      default:
        return baseProps;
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
          transition={{
            duration,
            delay: delay + (index * stagger),
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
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
          transition={{
            duration,
            delay: delay + (index * stagger),
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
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

export default AnimatedText;




