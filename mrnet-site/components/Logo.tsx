import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'white' | 'dark';
}

export default function Logo({ className = '', variant = 'default' }: LogoProps) {
  const colors = {
    default: {
      primary: '#5f6f5f', // sage-600
      secondary: '#4a594a', // sage-700
      text: '#2a312a', // sage-900
    },
    white: {
      primary: '#ffffff',
      secondary: '#f5f5f5',
      text: '#ffffff',
    },
    dark: {
      primary: '#2a312a',
      secondary: '#323a32',
      text: '#2a312a',
    },
  };

  const currentColors = colors[variant];

  return (
    <svg
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="mr.net logo"
    >
      {/* Background circle accent */}
      <circle cx="20" cy="30" r="18" fill={currentColors.primary} opacity="0.1" />

      {/* mr text */}
      <text
        x="10"
        y="40"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="32"
        fontWeight="700"
        fill={currentColors.primary}
      >
        mr
      </text>

      {/* .net text */}
      <text
        x="68"
        y="40"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="32"
        fontWeight="300"
        fill={currentColors.text}
      >
        .net
      </text>

      {/* Decorative dot */}
      <circle cx="120" cy="15" r="3" fill={currentColors.secondary} />
    </svg>
  );
}

// Alternative compact version for mobile
export function LogoCompact({ className = '', variant = 'default' }: LogoProps) {
  const colors = {
    default: {
      primary: '#5f6f5f',
      dot: '#4a594a',
    },
    white: {
      primary: '#ffffff',
      dot: '#f5f5f5',
    },
    dark: {
      primary: '#2a312a',
      dot: '#323a32',
    },
  };

  const currentColors = colors[variant];

  return (
    <svg
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="mr.net logo"
    >
      <circle cx="25" cy="25" r="20" fill={currentColors.primary} opacity="0.1" />
      <text
        x="25"
        y="32"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="20"
        fontWeight="700"
        fill={currentColors.primary}
        textAnchor="middle"
      >
        mr
      </text>
      <circle cx="40" cy="15" r="2.5" fill={currentColors.dot} />
    </svg>
  );
}
