import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Artifact } from '../data/artifact';

interface ArtifactIconProps {
  artifact: Artifact;
  onClick: (e: React.MouseEvent) => void;
  isSelected: boolean;
  isPickedUp: boolean;
}

export const ArtifactIcon = React.memo(({ artifact, onClick, isSelected, isPickedUp }: ArtifactIconProps) => {
  const [imageError, setImageError] = useState<boolean>(false);

  const isPage1 = artifact.id <= 5;
  const isSpecial = artifact.id === 1 || artifact.id === 4 || artifact.id === 10;
  const baseSize = isPage1
    ? (isSpecial ? 202 : 172)
    : (isSpecial ? 202 : 144);

  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center group pointer-events-auto select-none shrink-0"
      style={{ 
        cursor: isPickedUp ? 'grabbing' : (isSelected ? 'default' : 'pointer'),
        width: `${baseSize}px`
      }}
    >
      {/* Inner container to scale and elevate cleanly during selection / pick-up */}
      <motion.div
        animate={{ 
          scale: isPickedUp ? 1.15 : (isSelected ? 1.08 : 1.0),
          y: isPickedUp ? -12 : (isSelected ? -6 : 0)
        }}
        whileHover={{ scale: 1.03 }}
        transition={{ 
          duration: isPickedUp ? 0.18 : 0.22, 
          ease: 'easeOut' 
        }}
        style={{ 
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        {/* Icon Graphic Container */}
        <div className="relative flex items-center justify-center">
          {/* Soft Gold Pulse Effect on Hover / Active Pick-up */}
          <div 
            className={`absolute inset-0 rounded-full blur-md transition-all duration-300 pointer-events-none ${
              isPickedUp 
                ? 'bg-yellow-500/25' 
                : 'bg-yellow-600/0 group-hover:bg-yellow-500/15'
            }`} 
          />
          
          {imageError ? (
            <div 
              className="bg-red-950/40 border border-red-500/50 rounded-xl flex items-center justify-center p-2 text-center text-[10px] text-red-400 font-sans font-bold leading-tight select-none"
              style={{ width: baseSize, height: baseSize }}
            >
              Missing image:<br />{artifact.id}.png
            </div>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}images/${artifact.id}.png`}
              alt={artifact.title}
              onError={() => setImageError(true)}
              className={`object-contain transition-all duration-200 ${
                isPickedUp
                  ? 'brightness-115 drop-shadow-[0_20px_40px_rgba(238,215,161,0.95)]'
                  : isSelected
                    ? 'brightness-110 drop-shadow-[0_12px_24px_rgba(238,215,161,0.9)]'
                    : 'drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] group-hover:drop-shadow-[0_0_15px_rgba(238,215,161,0.7)] group-hover:brightness-105'
              }`}
              style={{
                width: baseSize,
                height: baseSize
              }}
            />
          )}
        </div>
        
        {/* Ancient handwriting style caption */}
        <span className="mt-3 font-serif text-[12px] md:text-[14px] text-amber-950/75 italic tracking-wider group-hover:text-amber-900 font-semibold select-none text-center">
          No. {artifact.id < 10 ? `0${artifact.id}` : artifact.id}
        </span>
      </motion.div>
    </div>
  );
});

ArtifactIcon.displayName = 'ArtifactIcon';
export default ArtifactIcon;
