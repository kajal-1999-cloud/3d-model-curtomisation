'use client';

import { useState } from 'react';
import ScooterViewer from './components/ScooterViewer';
import './customize.css';

export type PartConfig = {
  name: string;
  color: string;
  roughness?: number;
  metalness?: number;
};

const CUSTOMIZATIONS: Record<string, PartConfig[]> = {
  'Body Panels': [
    { name: 'Obsidian', color: '#1a1a2e', roughness: 0.3, metalness: 0.6 },
    { name: 'Crimson', color: '#8b0000', roughness: 0.3, metalness: 0.6 },
    { name: 'Forest', color: '#2d4c3b', roughness: 0.3, metalness: 0.6 },
    { name: 'Ghost', color: '#e2e2e2', roughness: 0.3, metalness: 0.6 },
    { name: 'Cyber Yellow', color: '#FFD700', roughness: 0.3, metalness: 0.6 },
  ],
  'Seat': [
    { name: 'Black Matte', color: '#222222', roughness: 0.9, metalness: 0.1 },
    { name: 'Tan Leather', color: '#8b5a2b', roughness: 0.7, metalness: 0.1 },
  ],
  'Wheels': [
    { name: 'Black Alloy', color: '#222222', roughness: 0.3, metalness: 0.8 },
    { name: 'White Alloy', color: '#dddddd', roughness: 0.3, metalness: 0.8 },
    { name: 'Silver Alloy', color: '#aaaaaa', roughness: 0.2, metalness: 0.9 },
    { name: 'Bronze Alloy', color: '#cd7f32', roughness: 0.3, metalness: 0.8 },
  ]
};

const PARTS = Object.keys(CUSTOMIZATIONS);

export default function CustomizePage() {
  const [selectedPartIndex, setSelectedPartIndex] = useState(0);
  
  const [partConfigs, setPartConfigs] = useState<Record<string, PartConfig>>({
    'Body Panels': CUSTOMIZATIONS['Body Panels'][0],
    'Seat': CUSTOMIZATIONS['Seat'][0],
    'Wheels': CUSTOMIZATIONS['Wheels'][0],
  });

  const selectedPart = PARTS[selectedPartIndex];

  const handlePrevPart = () => {
    setSelectedPartIndex((prev) => (prev > 0 ? prev - 1 : PARTS.length - 1));
  };

  const handleNextPart = () => {
    setSelectedPartIndex((prev) => (prev < PARTS.length - 1 ? prev + 1 : 0));
  };

  const handleConfigSelect = (config: PartConfig) => {
    setPartConfigs((prev) => ({
      ...prev,
      [selectedPart]: config,
    }));
  };

  const resetColors = () => {
    setPartConfigs({
      'Body Panels': CUSTOMIZATIONS['Body Panels'][0],
      'Seat': CUSTOMIZATIONS['Seat'][0],
      'Wheels': CUSTOMIZATIONS['Wheels'][0],
    });
  };

  return (
    <div className="customizer-root">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="brand-title">
          <h1>Zero MX</h1>
          <span>By You</span>
        </div>
        <div className="top-actions">
          <button className="btn-outline" onClick={resetColors}>Reset</button>
          <button className="btn-primary">Pre-Order</button>
        </div>
      </div>

      {/* 3D Viewer Canvas */}
      <ScooterViewer partConfigs={partConfigs} selectedPart={selectedPart} />

      {/* Rotate hint */}
      <div className="rotate-hint">
        <svg fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
        </svg>
        <span>Drag to rotate</span>
      </div>

      {/* Bottom Panel */}
      <div className="bottom-panel">
        <div className="panel-inner">
          
          <div className="part-selector">
            <button className="part-arrow" onClick={handlePrevPart}>&lt;</button>
            <div className="part-name">
              <div style={{ paddingBottom: '8px' }}>{selectedPart}</div>
              <div className="part-dots" style={{ justifyContent: 'center' }}>
                {PARTS.map((_, i) => (
                  <div key={i} className={`part-dot ${i === selectedPartIndex ? 'active' : ''}`} />
                ))}
              </div>
            </div>
            <button className="part-arrow" onClick={handleNextPart}>&gt;</button>
          </div>

          <div className="swatch-container">
            <div className="swatch-grid">
              {CUSTOMIZATIONS[selectedPart].map((config) => (
                <button
                  key={config.name}
                  className={`swatch ${partConfigs[selectedPart].color === config.color ? 'active' : ''}`}
                  onClick={() => handleConfigSelect(config)}
                  title={config.name}
                >
                  <div className="swatch-inner" style={{ backgroundColor: config.color }} />
                </button>
              ))}
            </div>
            <div className="color-label">
              {partConfigs[selectedPart].name}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
