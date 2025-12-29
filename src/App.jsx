import React, { useState, useEffect } from 'react';
import LinkInterface from './components/LinkInterface';
import SensoryOverlay from './components/SensoryOverlay';
import { triggerHaptic } from './lib/haptics';
import { soundEngine } from './lib/audio';

function App() {
  const [activeEffects, setActiveEffects] = useState([]);

  const toggleEffect = (effect) => {
    setActiveEffects(prev => {
      const isActive = prev.includes(effect);

      // Stop/Start Audio & Haptics
      if (isActive) {
        // Turning OFF
        if (effect === 'rain') soundEngine.stop('rain');
        if (effect === 'heat' || effect === 'cold') soundEngine.stop('wind');
        // Scent usually auto-stops in this simple engine or plays once, but let's leave it
        return prev.filter(e => e !== effect);
      } else {
        // Turning ON
        // Resume context in case it's suspended (browser policy)
        soundEngine.resume();

        // Haptics
        triggerHaptic(effect);

        // Audio
        if (effect === 'rain') soundEngine.playRain();
        if (effect === 'heat') soundEngine.playWind('heat');
        if (effect === 'cold') soundEngine.playWind('cold');
        if (effect === 'scent') {
          soundEngine.playScent();
          // Scent is transient in valid "sensation", but let's keep visual active
          // Maybe auto-off visual after 5s? Users might want to toggle it manually.
        }

        return [...prev, effect];
      }
    });
  };

  return (
    <div className="relative w-full h-screen bg-gray-900 text-white overflow-hidden font-sans">
      {/* Dynamic Background based on effects */}
      <div
        className="absolute inset-0 transition-colors duration-1000 ease-in-out"
        style={{
          background: activeEffects.includes('heat') ? '#1a0b00' :
            activeEffects.includes('cold') ? '#001020' :
              '#0f0f13'
        }}
      />

      <SensoryOverlay activeEffects={activeEffects} />

      <LinkInterface
        activeEffects={activeEffects}
        toggleEffect={toggleEffect}
      />
    </div>
  );
}

export default App;
