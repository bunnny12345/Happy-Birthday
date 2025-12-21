import React, { useState, useEffect } from 'react';

const SweetQuotes: React.FC = () => {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [showQuote, setShowQuote] = useState(true); // Start true

  const quotes = [
    "Happy birthday Gandu Babyyyy....😘😘",
    "I Love U dherrrr saraaaa...",
    "I miss you so muchhhh 🥹🥹",
    "kuch khiladooooo",
    "Ganduuu Chuinnn Chotuuu",
  ];

  useEffect(() => {
    // 1. Reveal the quote
    setShowQuote(true);

    // 2. Schedule the hide (after 3 seconds)
    const hideTimer = setTimeout(() => {
      setShowQuote(false);
    }, 3000); 

    // 3. Schedule the next quote change (Wait 3s visible + 0.5s for fade out)
    const nextQuoteTimer = setTimeout(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 3500); // 3000ms + 500ms transition time

    // Cleanup timers if component unmounts
    return () => {
      clearTimeout(hideTimer);
      clearTimeout(nextQuoteTimer);
    };
  }, [currentQuote]); // Re-run this effect every time 'currentQuote' changes

  return (
    <div
      className={`fixed top-8 left-8 z-50 transition-opacity duration-500 pointer-events-none ${
        showQuote ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="bg-white/80 rounded-2xl px-6 py-3 shadow-xl flex items-center gap-2 border border-pink-100">
        <p className="text-pink-500 font-semibold text-base md:text-lg whitespace-nowrap">
          {quotes[currentQuote]}
        </p>
        <span className="text-xl">💕</span>
      </div>
    </div>
  );
};

export default SweetQuotes;