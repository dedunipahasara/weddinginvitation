import React from 'react';

/**
 * @param {string} src - The path to your .jpeg image
 * @param {string} alt - Accessibility text
 * @param {string} caption - Optional text to show on hover
 * @param {string} className - Extra Tailwind classes for sizing
 */
const ImageCard = ({ src, alt, caption, className = "" }) => {
  return (
    <div className={`relative group overflow-hidden rounded-[2rem] bg-white shadow-lg transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 ${className}`}>
      
      {/* The Image */}
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        loading="lazy"
      />

      {/* Soft Gradient Overlay (Purple/Blue tint on hover) */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Glassmorphism Caption (Appears on Hover) */}
      {caption && (
        <div className="absolute bottom-4 left-4 right-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-3 text-center">
            <p className="text-white text-xs font-light tracking-[0.2em] uppercase">
              {caption}
            </p>
          </div>
        </div>
      )}

      {/* Decorative Corner (Optional Studio Ghibli style touch) */}
      <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-white/40 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};

export default ImageCard;