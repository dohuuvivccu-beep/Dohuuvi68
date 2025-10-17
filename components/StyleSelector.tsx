import React from 'react';
import type { StyleOption } from '../types';

interface StyleSelectorProps {
  styles: StyleOption[];
  selectedStyleId: string;
  onStyleChange: (styleId: string) => void;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ styles, selectedStyleId, onStyleChange }) => {
  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold mb-3 text-sky-300">2. Chọn Phong Cách</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleChange(style.id)}
            className={`relative aspect-square w-full rounded-lg overflow-hidden group focus:outline-none transition-all duration-300
              ${selectedStyleId === style.id 
                ? 'ring-4 ring-sky-400 ring-offset-2 ring-offset-gray-800' 
                : 'ring-2 ring-transparent hover:ring-sky-500'
              }`}
            aria-label={`Chọn phong cách ${style.label}`}
          >
            <img 
              src={style.imageUrl} 
              alt={style.label} 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <span className="absolute bottom-2 left-2 right-2 text-white text-sm font-bold text-center drop-shadow-md">
              {style.label}
            </span>
             {selectedStyleId === style.id && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-sky-500 rounded-full flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};