import React, { useState } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

export default function ValentineProposal() {
  const [stage, setStage] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [yesButtonScale, setYesButtonScale] = useState(1);
  const [noAttempts, setNoAttempts] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleNoHover = () => {
    // Move the "No" button to a random position
    const newX = Math.random() * 200 - 100;
    const newY = Math.random() * 200 - 100;
    setNoButtonPosition({ x: newX, y: newY });
    
    // Make the "Yes" button bigger each time
    setYesButtonScale(prev => Math.min(prev + 0.2, 3));
    setNoAttempts(prev => prev + 1);
  };

  const handleYes = () => {
    setShowConfetti(true);
    setStage(2);
  };

  const noMessages = [
    "No",
    "Are you sure?",
    "Really?",
    "Think again!",
    "Pretty please?",
    "You're breaking my heart 💔",
    "Last chance!",
    "Nooo 😢"
  ];

  const FloatingHeart = ({ delay, duration, left }) => (
    <div
      className="absolute animate-float"
      style={{
        left: `${left}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    >
      <Heart className="text-pink-400 fill-pink-400 opacity-30" size={24} />
    </div>
  );

  const Confetti = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          <Heart 
            className="text-pink-500 fill-pink-500" 
            size={Math.random() * 20 + 10}
            style={{ transform: `rotate(${Math.random() * 360}deg)` }}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-red-100 flex items-center justify-center p-4 overflow-hidden relative">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.3; }
          90% { opacity: 0.3; }
          100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float { animation: float linear infinite; }
        .animate-confetti { animation: confetti linear infinite; }
        .animate-pulse { animation: pulse 2s ease-in-out infinite; }
        .animate-bounce { animation: bounce 1s ease-in-out infinite; }
      `}</style>

      {/* Floating hearts background */}
      {[...Array(15)].map((_, i) => (
        <FloatingHeart 
          key={i}
          delay={i * 0.8}
          duration={8 + Math.random() * 4}
          left={Math.random() * 100}
        />
      ))}

      {showConfetti && <Confetti />}

      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full relative z-10">
        {stage === 0 && (
          <div className="text-center space-y-8 animate-fadeIn">
            <div className="flex justify-center">
              <Heart className="text-red-500 fill-red-500 animate-pulse" size={80} />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
              Hey Beautiful! 💕
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              I've been thinking about how amazing you are and how lucky I am to have you in my life...
            </p>
            
            <button
              onClick={() => setStage(1)}
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-pink-600 hover:to-red-600 transform hover:scale-105 transition-all shadow-lg"
            >
              Continue 💖
            </button>
          </div>
        )}

        {stage === 1 && (
          <div className="text-center space-y-8">
            <div className="flex justify-center gap-2">
              <Star className="text-yellow-500 fill-yellow-500 animate-bounce" size={40} />
              <Sparkles className="text-pink-500 fill-pink-500 animate-pulse" size={50} />
              <Star className="text-yellow-500 fill-yellow-500 animate-bounce" size={40} style={{ animationDelay: '0.2s' }} />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600">
              Will You Be My Valentine? 💝
            </h1>
            
            <p className="text-lg text-gray-600">
              I promise to make this Valentine's Day (and every day) special! 🌹
            </p>

            {noAttempts > 3 && (
              <p className="text-sm text-pink-600 italic animate-pulse">
                The "Yes" button is getting bigger... it's a sign! 😉
              </p>
            )}
            
            <div className="flex gap-4 justify-center items-center flex-wrap pt-4">
              <button
                onClick={handleYes}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 transition-all shadow-lg"
                style={{ transform: `scale(${yesButtonScale})` }}
              >
                Yes! 💚
              </button>
              
              <button
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                className="bg-gray-400 text-white px-8 py-4 rounded-full text-xl font-bold transition-all shadow-lg relative"
                style={{
                  transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
                  transition: 'transform 0.3s ease-out'
                }}
              >
                {noMessages[Math.min(noAttempts, noMessages.length - 1)]}
              </button>
            </div>

            {noAttempts > 0 && (
              <p className="text-sm text-gray-500 italic mt-4">
                Try clicking "No" attempts: {noAttempts} 😏
              </p>
            )}
          </div>
        )}

        {stage === 2 && (
          <div className="text-center space-y-8 animate-fadeIn">
            <div className="flex justify-center gap-3">
              {[...Array(5)].map((_, i) => (
                <Heart 
                  key={i}
                  className="text-red-500 fill-red-500 animate-bounce" 
                  size={50}
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600">
              Yay! 🎉
            </h1>
            
            <p className="text-2xl text-gray-700 font-semibold">
              I knew you'd say yes! 😊
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              You just made me the happiest person! Can't wait to celebrate Valentine's Day with you. Get ready for lots of love, laughter, and surprises! 💕✨
            </p>

            <div className="bg-gradient-to-r from-pink-50 to-red-50 p-6 rounded-2xl">
              <p className="text-xl font-semibold text-gray-800 mb-2">
                You + Me = 💖
              </p>
              <p className="text-gray-600">
                This Valentine's Day is going to be amazing!
              </p>
            </div>

            <button
              onClick={() => {
                setStage(0);
                setNoAttempts(0);
                setYesButtonScale(1);
                setNoButtonPosition({ x: 0, y: 0 });
                setShowConfetti(false);
              }}
              className="text-pink-600 hover:text-pink-700 underline text-sm"
            >
              Start over (just for fun 😄)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
