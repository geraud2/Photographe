// src/components/layout/SplashScreen.tsx
import { useEffect, useState } from 'react';
import { Camera, Sparkles, ChevronRight } from 'lucide-react';

interface SplashScreenProps {
  onFinish?: () => void;
  duration?: number;
}

export default function SplashScreen({ onFinish, duration = 3500 }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, duration / 50);

    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        if (onFinish) onFinish();
      }, 500);
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [duration, onFinish]);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      transition: 'opacity 0.5s ease-out',
      opacity: fadeOut ? 0 : 1
    }}>
      <div style={{
        textAlign: 'center',
        padding: '20px',
        animation: 'fadeInUp 0.6s ease-out'
      }}>
        {/* Logo animé avec icône Camera */}
        <div style={{
          marginBottom: '24px',
          animation: 'pulse 2s ease-in-out infinite'
        }}>
          <div style={{
            width: '120px',
            height: '120px',
            margin: '0 auto',
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
            border: '2px solid rgba(255, 255, 255, 0.3)'
          }}>
            <Camera 
              size={56} 
              color="white" 
              style={{
                animation: 'bounce 1s ease-in-out infinite'
              }}
            />
          </div>
        </div>

        {/* Titre avec icône Sparkles */}
        <h1 style={{
          color: 'white',
          fontSize: '36px',
          fontWeight: 800,
          margin: '0 0 8px 0',
          letterSpacing: '-0.5px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px'
        }}>
          BossDonc
          <Sparkles size={24} color="#ffd700" />
        </h1>
        
        <p style={{
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '15px',
          margin: '0 0 32px 0',
          fontWeight: 500
        }}>
          Plateforme Photographe Premium
        </p>

        {/* Barre de progression */}
        <div style={{
          width: '240px',
          height: '4px',
          margin: '0 auto 24px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #ffd700, #fff)',
            borderRadius: '4px',
            position: 'relative',
            transition: 'width 0.1s linear'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              width: '30px',
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5))',
              animation: 'shimmer 1.5s infinite'
            }}></div>
          </div>
        </div>

        {/* Loading dots animés */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          marginBottom: '32px'
        }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: '10px',
                height: '10px',
                background: 'white',
                borderRadius: '50%',
                opacity: 0.4,
                animation: 'dotPulse 1.4s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>

        {/* Version et footer */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: '12px'
        }}>
          <span>📸 v1.0.0</span>
          <span>•</span>
          <span>© 2026 BossDonc</span>
        </div>
      </div>

      {/* Animations CSS inline */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
        
        @keyframes dotPulse {
          0%, 60%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          30% {
            opacity: 1;
            transform: scale(1.3);
          }
        }
      `}</style>
    </div>
  );
}