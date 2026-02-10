import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon';
  className?: string;
}

export default function Logo({ size = 'md', variant = 'full', className = '' }: LogoProps) {
  const sizes = {
    sm: { icon: 32, text: 'text-lg' },
    md: { icon: 40, text: 'text-xl' },
    lg: { icon: 48, text: 'text-2xl' },
    xl: { icon: 64, text: 'text-3xl' },
  };

  const { icon, text } = sizes[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Icon */}
      <div 
        className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-armely-blue to-armely-blue-dark shadow-lg"
        style={{ width: icon, height: icon }}
      >
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          className="w-[60%] h-[60%]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Stylized 'A' representing Armely */}
          <path 
            d="M20 4L4 36H12L14.5 30H25.5L28 36H36L20 4ZM17 24L20 16L23 24H17Z" 
            fill="white"
          />
          {/* Graduation cap accent */}
          <path 
            d="M20 2L32 8L20 14L8 8L20 2Z" 
            fill="rgba(255,255,255,0.3)"
          />
        </svg>
        {/* Shine effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" />
      </div>

      {/* Text */}
      {variant === 'full' && (
        <div className="flex flex-col">
          <span className={`font-display font-bold text-armely-navy ${text} leading-tight`}>
            Armely
          </span>
          <span className="text-xs font-medium text-gray-500 tracking-wider uppercase">
            University
          </span>
        </div>
      )}
    </div>
  );
}
