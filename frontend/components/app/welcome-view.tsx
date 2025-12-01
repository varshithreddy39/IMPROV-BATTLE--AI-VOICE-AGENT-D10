'use client';

import { Button } from '@/components/livekit/button';
import { useEffect, useState } from 'react';

// Animated background network
function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20">
      <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {/* Animated connecting lines */}
        <g className="animate-network">
          <line x1="10%" y1="20%" x2="30%" y2="40%" stroke="url(#line-gradient)" strokeWidth="1" />
          <line x1="30%" y1="40%" x2="50%" y2="30%" stroke="url(#line-gradient)" strokeWidth="1" />
          <line x1="50%" y1="30%" x2="70%" y2="50%" stroke="url(#line-gradient)" strokeWidth="1" />
          <line x1="70%" y1="50%" x2="90%" y2="35%" stroke="url(#line-gradient)" strokeWidth="1" />
          <line x1="20%" y1="70%" x2="40%" y2="80%" stroke="url(#line-gradient)" strokeWidth="1" />
          <line x1="40%" y1="80%" x2="60%" y2="75%" stroke="url(#line-gradient)" strokeWidth="1" />
          <line x1="60%" y1="75%" x2="80%" y2="85%" stroke="url(#line-gradient)" strokeWidth="1" />
        </g>
        {/* Animated nodes */}
        <g className="animate-pulse-nodes">
          <circle cx="10%" cy="20%" r="3" fill="#10b981" opacity="0.6" />
          <circle cx="30%" cy="40%" r="3" fill="#8b5cf6" opacity="0.6" />
          <circle cx="50%" cy="30%" r="3" fill="#10b981" opacity="0.6" />
          <circle cx="70%" cy="50%" r="3" fill="#8b5cf6" opacity="0.6" />
          <circle cx="90%" cy="35%" r="3" fill="#10b981" opacity="0.6" />
          <circle cx="20%" cy="70%" r="3" fill="#8b5cf6" opacity="0.6" />
          <circle cx="40%" cy="80%" r="3" fill="#10b981" opacity="0.6" />
          <circle cx="60%" cy="75%" r="3" fill="#8b5cf6" opacity="0.6" />
          <circle cx="80%" cy="85%" r="3" fill="#10b981" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

function ImprovMaskIcon() {
  return (
    <div className="mb-8 flex gap-6 items-center justify-center">
      {/* Comedy Mask */}
      <div className="animate-float">
        <svg
          width="56"
          height="56"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-emerald-400 transition-all duration-300 hover:scale-110 hover:rotate-12 drop-shadow-lg"
        >
          <circle cx="50" cy="50" r="40" fill="currentColor" opacity="0.15" />
          <path
            d="M50 20C33.43 20 20 33.43 20 50C20 66.57 33.43 80 50 80C66.57 80 80 66.57 80 50C80 33.43 66.57 20 50 20ZM35 45C35 41.69 37.69 39 41 39C44.31 39 47 41.69 47 45C47 48.31 44.31 51 41 51C37.69 51 35 48.31 35 45ZM60 65C55 65 50 63 46 60C44 58 44 55 46 53C48 51 51 51 53 53C55 55 57 56 60 56C63 56 65 55 67 53C69 51 72 51 74 53C76 55 76 58 74 60C70 63 65 65 60 65ZM59 51C55.69 51 53 48.31 53 45C53 41.69 55.69 39 59 39C62.31 39 65 41.69 65 45C65 48.31 62.31 51 59 51Z"
            fill="currentColor"
          />
        </svg>
      </div>
      
      {/* Tragedy Mask */}
      <div className="animate-float-delayed">
        <svg
          width="56"
          height="56"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-fuchsia-400 transition-all duration-300 hover:scale-110 hover:-rotate-12 drop-shadow-lg"
        >
          <circle cx="50" cy="50" r="40" fill="currentColor" opacity="0.15" />
          <path
            d="M50 20C33.43 20 20 33.43 20 50C20 66.57 33.43 80 50 80C66.57 80 80 66.57 80 50C80 33.43 66.57 20 50 20ZM35 45C35 41.69 37.69 39 41 39C44.31 39 47 41.69 47 45C47 48.31 44.31 51 41 51C37.69 51 35 48.31 35 45ZM60 70C55 70 50 68 46 65C44 63 44 60 46 58C48 56 51 56 53 58C55 60 57 61 60 61C63 61 65 60 67 58C69 56 72 56 74 58C76 60 76 63 74 65C70 68 65 70 60 70ZM59 51C55.69 51 53 48.31 53 45C53 41.69 55.69 39 59 39C62.31 39 65 41.69 65 45C65 48.31 62.31 51 59 51Z"
            fill="currentColor"
            transform="scale(1, -1) translate(0, -100)"
          />
        </svg>
      </div>
    </div>
  );
}

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleStartCall = () => {
    if (name.trim()) {
      // Store name in session storage so agent can use it
      sessionStorage.setItem('playerName', name.trim());
      onStartCall();
    }
  };

  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden">
      {/* Animated network background */}
      <AnimatedBackground />
      
      <section className={`flex flex-col items-center justify-center text-center px-4 relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <ImprovMaskIcon />

        <h1 className="text-6xl md:text-7xl font-bold mb-4 tracking-tight animate-slide-up">
          <span className="text-emerald-400 drop-shadow-[0_0_30px_rgba(16,185,129,0.5)]">
            IMPROV BATTLE
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-3 font-medium animate-slide-up-delayed">
          The Ultimate Voice Improv Game Show
        </p>

        <p className="text-base md:text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed animate-fade-in">
          Face off against our AI host in a hilarious improv challenge! 
          You'll get wild scenarios, perform them with your voice, 
          and get instant feedback.
        </p>

        <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-8 mb-10 max-w-md border border-slate-700/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300 hover:shadow-[0_8px_48px_rgba(16,185,129,0.2)] hover:border-emerald-500/30 animate-card-slide-up">
          <h3 className="text-lg font-semibold text-white mb-5 flex items-center justify-center gap-2">
            <span className="text-emerald-400">✨</span>
            How It Works
            <span className="text-fuchsia-400">✨</span>
          </h3>
          <ul className="text-left text-slate-300 space-y-3 text-sm">
            {[
              'Get a crazy improv scenario',
              'Perform it with your voice',
              'Say "end scene" when done',
              'Get instant feedback from the host',
              'Complete 3 rounds of improv!'
            ].map((text, index) => (
              <li 
                key={index}
                className="flex items-start gap-3 transition-all duration-200 hover:translate-x-1 animate-list-item"
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                <span className="text-emerald-400 font-bold min-w-[20px]">{index + 1}.</span>
                <span className="text-slate-300">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Name Input */}
        <div className="w-80 mb-6 animate-input-fade">
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2 text-left">
            Your Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleStartCall()}
            placeholder="Enter your name..."
            className="w-full px-4 py-3 bg-slate-900/70 border-2 border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all duration-300 hover:border-slate-600"
            autoComplete="off"
          />
        </div>

        <Button 
          variant="primary" 
          size="lg" 
          onClick={handleStartCall}
          disabled={!name.trim()}
          className="group relative w-80 h-14 text-lg font-semibold bg-slate-900 border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-slate-900 disabled:bg-slate-800 disabled:border-slate-700 disabled:text-slate-600 disabled:cursor-not-allowed transform hover:scale-102 active:scale-98 disabled:transform-none transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] disabled:shadow-none rounded-xl overflow-hidden animate-button-bounce"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <span>▶</span>
            {startButtonText}
          </span>
        </Button>

        <p className="text-slate-500 mt-8 text-sm animate-fade-in-delayed">
          🎬 Lights, camera, IMPROV! 🎬
        </p>
      </section>

      <div className="fixed bottom-5 left-0 flex w-full items-center justify-center z-10">
        <p className="text-slate-600 max-w-prose pt-1 text-xs leading-5 font-normal text-pretty md:text-sm">
          Powered by LiveKit Agents & Murf Falcon TTS
        </p>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes card-slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes list-item {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes input-fade {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes button-bounce {
          0% { opacity: 0; transform: scale(0.9); }
          50% { transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes network {
          0%, 100% { opacity: 0.3; transform: translateY(0); }
          50% { opacity: 0.6; transform: translateY(-5px); }
        }
        @keyframes pulse-nodes {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 3s ease-in-out infinite;
          animation-delay: 0.5s;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
        .animate-slide-up-delayed {
          animation: slide-up 0.8s ease-out 0.2s forwards;
          opacity: 0;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out 0.4s forwards;
          opacity: 0;
        }
        .animate-fade-in-delayed {
          animation: fade-in 1s ease-out 0.6s forwards;
          opacity: 0;
        }
        .animate-card-slide-up {
          animation: card-slide-up 0.6s ease-out 0.5s forwards;
          opacity: 0;
        }
        .animate-list-item {
          animation: list-item 0.4s ease-out forwards;
          opacity: 0;
        }
        .animate-input-fade {
          animation: input-fade 0.5s ease-out 1.2s forwards;
          opacity: 0;
        }
        .animate-button-bounce {
          animation: button-bounce 0.6s ease-out 1.4s forwards;
          opacity: 0;
        }
        .animate-network {
          animation: network 60s ease-in-out infinite;
        }
        .animate-pulse-nodes {
          animation: pulse-nodes 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
