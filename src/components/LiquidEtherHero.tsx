"use client";

import React from 'react';
import LiquidEther from './LiquidEther';


interface LiquidEtherHeroProps {
  colors?: string[];
  height?: string | number;
}


const LiquidEtherHero: React.FC<LiquidEtherHeroProps> = ({
  colors = ['#5227FF', '#FF9FFC', '#B19EEF'],
  height = '70vh',
}) => {
  return (
    <div style={{ width: '100%', height, position: 'relative', overflow: 'hidden' }}>
      {/* Liquid Ether fills the hero */}
      <LiquidEther
        colors={colors}
        mouseForce={20}
        cursorSize={100}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={2.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
        style={{ width: '100%', height: '100%' }}
      />


      {/* Overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        color: 'white', textAlign: 'center',
        pointerEvents: 'none' // avoid blocking mouse events for LiquidEther
      }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Want to join as an artist?</h1>
        <button style={{
          padding: '12px 24px', borderRadius: '8px',
          fontSize: '1rem', background: '#FF9FFC', border: 'none', cursor: 'pointer',
          pointerEvents: 'auto' // make button clickable
        }}>Click Here</button>
      </div>
    </div>
  );
};


export default LiquidEtherHero;