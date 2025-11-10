'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface SplitTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  splitBy?: 'characters' | 'words';
  animateOnMount?: boolean;
}

const SplitText = ({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  stagger = 0.05,
  direction = 'up',
  splitBy = 'characters',
  animateOnMount = false
}: SplitTextProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });
  const shouldAnimate = animateOnMount || isInView;

  // Split text into characters or words
  const splitText = (text: string) => {
    if (splitBy === 'characters') {
      return text.split('').map((char, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ 
            opacity: 0, 
            y: direction === 'up' ? 20 : direction === 'down' ? -20 : 0,
            x: direction === 'left' ? 20 : direction === 'right' ? -20 : 0
          }}
          animate={shouldAnimate ? { 
            opacity: 1, 
            y: 0, 
            x: 0 
          } : {}}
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
          initial={{ 
            opacity: 0, 
            y: direction === 'up' ? 20 : direction === 'down' ? -20 : 0,
            x: direction === 'left' ? 20 : direction === 'right' ? -20 : 0
          }}
          animate={shouldAnimate ? { 
            opacity: 1, 
            y: 0, 
            x: 0 
          } : {}}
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

export default SplitText;




