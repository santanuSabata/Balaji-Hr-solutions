import React from 'react';
import { useSettings } from '../context/SettingsContext';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  light?: boolean;
}

export default function Logo({ className = '', iconOnly = false, light = false }: LogoProps) {
  const { settings } = useSettings();

  const nameParts = settings.websiteName ? settings.websiteName.split(' ') : ['BALAJI', 'HR', 'SOLUTIONS'];
  const firstWord = nameParts[0] || 'BALAJI';
  const restOfName = nameParts.slice(1).join(' ') || 'HR SOLUTIONS';

  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`} id="brand-logo-container">
      {settings.websiteLogo ? (
        <div className="relative shrink-0 transition-all duration-500 hover:scale-[1.05]" id="logo-image-container">
          <img 
            src={settings.websiteLogo} 
            alt={settings.websiteName} 
            className="w-12 h-12 object-contain rounded-none border border-gray-100 bg-white p-0.5" 
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      ) : (
        <div 
          className="relative shrink-0 transition-all duration-500 hover:scale-[1.05]"
          id="logo-vector-medallion"
        >
        <svg 
          width="48" 
          height="48" 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_4px_rgba(128,0,0,0.15)]"
        >
          {/* Radial maroon-red backdrop with 3D gradient */}
          <defs>
            <radialGradient id="maroonRadial" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
              <stop offset="0%" stopColor="#C02020" />
              <stop offset="65%" stopColor="#800000" />
              <stop offset="100%" stopColor="#4A0000" />
            </radialGradient>
            
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2B2" />
              <stop offset="35%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#AA7C11" />
            </linearGradient>

            <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF8C00" />
              <stop offset="100%" stopColor="#FF4500" />
            </linearGradient>
            
            <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="1.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Symmetrical Elegant Foliage Flourishes (Red/Gold styled) flanking the circle */}
          {/* Left Leaf Scrollwork */}
          <path 
            d="M 12,50 C 4,45 2,35 6,28 C 8,24 13,24 16,28 C 18,32 15,38 18,44 C 19,46 22,48 24,50" 
            stroke="url(#goldGradient)" 
            strokeWidth="1.2" 
            fill="none" 
            opacity="0.85"
          />
          <path 
            d="M 8,36 C 2,34 1,28 3,24" 
            stroke="url(#goldGradient)" 
            strokeWidth="1" 
            fill="none" 
            opacity="0.7"
          />
          {/* Right Leaf Scrollwork */}
          <path 
            d="M 88,50 C 96,45 98,35 94,28 C 92,24 87,24 84,28 C 82,32 85,38 82,44 C 81,46 78,48 76,50" 
            stroke="url(#goldGradient)" 
            strokeWidth="1.2" 
            fill="none" 
            opacity="0.85"
          />
          <path 
            d="M 92,36 C 98,34 99,28 97,24" 
            stroke="url(#goldGradient)" 
            strokeWidth="1" 
            fill="none" 
            opacity="0.7"
          />

          {/* Thick maroon & gold outer ring with ornamental notches */}
          <circle cx="50" cy="50" r="41" fill="url(#maroonRadial)" stroke="url(#goldGradient)" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="37.5" stroke="#4A0000" strokeWidth="1" opacity="0.6" fill="none" />

          {/* Globe/Network Lat-Long background lines mapping national connectivity */}
          <path d="M 18,50 A 32,32 0 0,0 82,50" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.25" fill="none" />
          <path d="M 23,35 A 32,32 0 0,0 77,35" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.2" fill="none" />
          <path d="M 23,65 A 32,32 0 0,0 77,65" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.2" fill="none" />
          <path d="M 50,14 L 50,86" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.25" fill="none" />
          <path d="M 50,14 A 36,36 0 0,0 50,86" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.25" fill="none" />
          <path d="M 50,14 A 18,36 0 0,0 50,86" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.15" fill="none" />
          <path d="M 50,14 A 18,36 0 0,1 50,86" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.15" fill="none" />

          {/* Network dots */}
          <circle cx="28" cy="35" r="1.5" fill="url(#goldGradient)" opacity="0.5" />
          <circle cx="72" cy="35" r="1.5" fill="url(#goldGradient)" opacity="0.5" />
          <circle cx="20" cy="50" r="1.5" fill="url(#goldGradient)" opacity="0.5" />
          <circle cx="80" cy="50" r="1.5" fill="url(#goldGradient)" opacity="0.5" />
          <circle cx="28" cy="65" r="1.5" fill="url(#goldGradient)" opacity="0.5" />
          <circle cx="72" cy="65" r="1.5" fill="url(#goldGradient)" opacity="0.5" />

          {/* Elegant gold halo behind head */}
          <circle cx="50" cy="30" r="11" stroke="url(#goldGradient)" strokeWidth="1" fill="none" strokeDasharray="3 2" opacity="0.45" />
          <circle cx="50" cy="30" r="8.5" fill="#800000" stroke="url(#goldGradient)" strokeWidth="0.75" opacity="0.7" />

          {/* Lord Hanuman Vector Path (Beautiful detailed silhouette showing meditation and Gada) */}
          <g filter="url(#subtleGlow)">
            {/* Crown / Mukut */}
            <path 
              d="M 46,21 L 50,14 L 54,21 L 52,23 L 48,23 Z" 
              fill="url(#goldGradient)" 
              stroke="#500000" 
              strokeWidth="0.5" 
            />
            {/* Halo radiating rays */}
            <path d="M 50,13 L 50,10 M 44,16 L 41,14 M 56,16 L 59,14 M 43,21 L 40,20 M 57,21 L 60,20" stroke="url(#goldGradient)" strokeWidth="0.75" />

            {/* Meditative Face Outline & Ears with Kundalas (earrings) */}
            <path d="M 45,24 C 45,23 55,23 55,24 C 55,27 54,30 50,31 C 46,30 45,27 45,24 Z" fill="url(#goldGradient)" />
            {/* Ears & Kundala circles */}
            <circle cx="43.5" cy="26" r="1.5" fill="url(#goldGradient)" stroke="#800000" strokeWidth="0.5" />
            <circle cx="56.5" cy="26" r="1.5" fill="url(#goldGradient)" stroke="#800000" strokeWidth="0.5" />
            
            {/* Broad Shoulders and Arms in Blessing Mudra */}
            {/* Right Arm raised in Abhaya Mudra (Blessing gesture) */}
            <path d="M 43,33 C 41,33 39,36 41,39 C 42,41 43,41 43,39 Z" fill="url(#goldGradient)" />
            <path d="M 42,34 L 40,36 C 39.5,37 39.5,39 41,40 C 42.5,41 43.5,39 43,36 Z" fill="url(#goldGradient)" />
            {/* Bless hand */}
            <path d="M 39,32 C 38.5,32 38.5,34 39.5,35" stroke="url(#goldGradient)" strokeWidth="1" strokeLinecap="round" />

            {/* Torso & Sacred Thread (Janeu) */}
            <path d="M 44,32 L 56,32 L 55,48 L 45,48 Z" fill="url(#goldGradient)" />
            {/* Neck necklaces (Mala) */}
            <path d="M 47,32 C 48,35 52,35 53,32" stroke="#800000" strokeWidth="0.75" fill="none" />
            <path d="M 46,34 C 48,38 52,38 54,34" stroke="#800000" strokeWidth="0.5" fill="none" />
            {/* Sacred Janeu thread */}
            <path d="M 46,33 L 53,46" stroke="#800000" strokeWidth="0.5" opacity="0.6" />

            {/* Diagonal Gada (Mace) resting on left shoulder */}
            {/* Shaft of the Gada */}
            <path 
              d="M 52,35 L 67,19" 
              stroke="url(#goldGradient)" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              id="gada-shaft"
            />
            {/* Bulbous decorative Gada head at top right */}
            <path 
              d="M 64,16 C 63,14 65,11 68,11 C 71,11 73,14 71,17 C 70,20 67,20 64,16 Z" 
              fill="url(#goldGradient)" 
              stroke="#600000" 
              strokeWidth="0.5"
            />
            {/* Gada head rings and point */}
            <circle cx="68" cy="14" r="3.5" stroke="#800000" strokeWidth="0.5" fill="none" />
            <path d="M 68,10 L 70,8 L 69,11" fill="url(#goldGradient)" />

            {/* Cross-legged Lotus Meditative Posture (Padmasana) */}
            <path d="M 36,46 C 36,46 40,54 50,54 C 60,54 64,46 64,46 C 65,49 61,54 50,54 C 39,54 35,49 36,46 Z" fill="url(#goldGradient)" />
            {/* Folded legs detailed paths */}
            <path d="M 36,46 C 41,45 44,48 48,51" stroke="#800000" strokeWidth="0.75" fill="none" />
            <path d="M 64,46 C 59,45 56,48 52,51" stroke="#800000" strokeWidth="0.75" fill="none" />
            <path d="M 42,50 C 45,51 47,49 48,47" stroke="#800000" strokeWidth="0.5" fill="none" />
            <path d="M 58,50 C 55,51 53,49 52,47" stroke="#800000" strokeWidth="0.5" fill="none" />

            {/* Feet soles detail in center of lotus position */}
            <circle cx="45" cy="49" r="2" fill="url(#goldGradient)" stroke="#800000" strokeWidth="0.5" />
            <circle cx="55" cy="49" r="2" fill="url(#goldGradient)" stroke="#800000" strokeWidth="0.5" />
          </g>

          {/* Elegant gold decorative banner line or arch inside the circle */}
          <path d="M 20,74 L 80,74" stroke="url(#goldGradient)" strokeWidth="1.2" />
          <path d="M 32,77 L 68,77" stroke="url(#goldGradient)" strokeWidth="0.75" opacity="0.7" />
        </svg>
        </div>
      )}

      {!iconOnly && (
        <div className="flex flex-col leading-none gap-0.5" id="brand-logo-text">
          <span
            className={`font-serif text-xl tracking-wider font-bold ${
              light ? 'text-[#fdfcfb]' : 'text-[#800000]'
            }`}
          >
            {firstWord}
          </span>
          <span
            className="font-sans text-[9px] uppercase tracking-[0.22em] font-extrabold text-[#D4AF37]"
          >
            {restOfName}
          </span>
        </div>
      )}
    </div>
  );
}
