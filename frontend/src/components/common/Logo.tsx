import React from 'react';
import Image from 'next/image';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'icon';
  className?: string;
}

export default function Logo({ size = 'md', variant = 'full', className = '' }: LogoProps) {
  const sizes = {
    sm: { height: 32 },
    md: { height: 40 },
    lg: { height: 60 },
    xl: { height: 80 },
  };

  const { height } = sizes[size];

  if (variant === 'icon') {
    return (
      <div className={`flex items-center ${className}`}>
        <Image 
          src="/armely-uni.svg" 
          alt="Armely University Logo" 
          width={height * 3.75} 
          height={height}
          priority
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center ${className}`}>
      <Image 
        src="/armely-uni.svg" 
        alt="Armely University" 
        width={height * 3.75} 
        height={height}
        priority
        className="object-contain"
      />
    </div>
  );
}
