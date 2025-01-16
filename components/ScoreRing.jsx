'use client';
import { useEffect, useRef } from 'react';

export default function ScoreRing({ score = 0, size = 150, strokeWidth = 9, className = '' }) {
  const radius = (size / 2) - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const circleRef = useRef(null);

  const color = score >= 70 ? '#10B981' : score >= 40 ? '#F59E0B' : '#EF4444';

  useEffect(() => {
    const offset = circumference - (circumference * score / 100);
    setTimeout(() => {
      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = offset;
      }
    }, 150);
  }, [score, circumference]);

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth}
        />
        <circle
          ref={circleRef}
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-[stroke-dashoffset] duration-[1.5s] ease-out"
        />
        <text
          x={size / 2} y={size / 2 - 6}
          textAnchor="middle" dominantBaseline="middle"
          fill="white" fontSize={size * 0.2} fontWeight="900"
          fontFamily="serif"
        >
          {score}%
        </text>
        <text
          x={size / 2} y={size / 2 + 16}
          textAnchor="middle" fill="#64748B" fontSize="10"
          fontWeight="600" letterSpacing="1"
        >
          READINESS
        </text>
      </svg>
    </div>
  );
}
