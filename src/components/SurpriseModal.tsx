import React, { useState, useEffect, useRef } from "react";
// Make sure to import your CSS if it's not global
// import '../App.css'; 

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// --- EDIT YOUR LETTER HERE ---
// Each object in this array is a separate page.
// 'lines' is an array of strings, where each string is a new line of text.
const letterContent = [
  {
    title: "My Silli, Not So Silly",
    lines: [
      "They call her Silli, but silly she’s not",
      "She’s wiser than wisdom, with love well-taught.",
      "When storms of an argument start to appear",
      "She clears them away, makes the sky bright and clear.",
      <br />,
      "So caring, so patient, she mends what is torn",
      "No grudges are carried, no silent scorn.",
      "She speaks from her heart, soft words that heal,",
      "Her way of support is steady, so real.",
      <br />,
      "Now—about her mornings (or should I say noon?),",
      "She wakes up at 11, sings with the moon.",
      "A night owl by nature, a dreamer by day,",
      "She snoozes the sun, lets the night light her way.",
      <br />,
      "She’s just five feet, a pocket-sized flame,",
      "But oh, how she makes the world feel tame.",
      "Though small in height, she’s mighty inside,",
      "With her by my side, I’ve nothing to hide.",
      <br />,

      "I can be myself—no masks, no guise,",
      "Her love holds me safe, her warmth never lies.",
      "So here’s to my Silli, my heart’s sweetest part,",
      "Not silly at all—just smart, brave, and heart.",
    ]
  },
   {
    title: "I miss u bachaaa",
    lines: [
      "I miss u very much chotuuu",
      "It has been so many days, meko apko dekhe hue",
      "i miss u everyday, i miss walking with",
      "i miss holding your hands while walking",
      "I miss kissing u while walking on the BGU road",
      "Boobie ko bhi miss kr raha, usko bhi happy bday bol dena",
      "aap meko chodke chale gaye and aap apna bday bhi mere bina mana rahe ",
      "meko bohat cry araha baby, i miss u very much",
      "aap meko snaps bhejoooo, aaj kal aur bilkul ni bhejte",
      "meko apko dekhna haiiiiiiii"
      
    ]
  },

  {
    title: "Happy Birthday My Baby",
    lines: [
      "Aur tum jo meko itne din se bol rahe",
      "ki mei apko time ni de raha, to aap samjhooo",
      "ki mei isme busy tha, mei sirf AOT ni dekh rha tha",
      "samjheeeeeeeeeeee Ganduuuuuuuu babyyyyyyy",
      "I love you so so so muchhhhh, more than i can express",
      "with my words. so meko TTYL maat bolo aurrr",
      "mei to pyaraaa hoonnnn",
      "chodo ye saab , chalo aapki baat karte, i hope apko",
      "mera ye chota sa poem pasand aya hoga ",
      "aur agar pasand aya hai to zara kuch swiggy karwa",
      "dena kal , manta hoon ki bday apka hai",
      "lekin aap meko agar gift mei khana dedo ",
      "to koi problem ni hai meko",
      "HAppy birthday Babyyyyyy",
      "Enjoy karo aap ache seee aaj ka din",
      "meko batana kya kya kiye bday pe aram se",
      "kal ka din khatam ho jane par",
      "I love uuuu dheerrrr saraaaa",
     
    ]
  },
 
];

const SurpriseModal: React.FC<SurpriseModalProps> = ({ isOpen, onClose }) => {
  const [sparkles, setSparkles] = useState<
    Array<{ id: number; x: number; y: number; delay: number }>
  >([]);
  const [showLetter, setShowLetter] = useState(false);

  // New State for Page Navigation
  const [currentPage, setCurrentPage] = useState(0);
  // --- 2. Create Ref for the scrollable container ---
  const modalRef = useRef<HTMLDivElement>(null);

  // --- 3. Auto-scroll to top when page changes ---
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.scrollTop = 0;
    }
  }, [currentPage]); // Runs whenever currentPage changes

  useEffect(() => {
    if (isOpen) {
      // Reset to page 0 every time modal opens
      setCurrentPage(0);

      // Create sparkles
      const sparklesData = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setSparkles(sparklesData);

      // Show letter after sparkles animation
      setTimeout(() => setShowLetter(true), 1000);
    } else {
      setShowLetter(false);
    }
  }, [isOpen]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentPage < letterContent.length - 1) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  if (!isOpen) return null;

  // Determine if it is the last page to show the signature
  const isLastPage = currentPage === letterContent.length - 1;

  return (
    <div className="surprise-modal-overlay" onClick={onClose}>
      <div className="surprise-modal" onClick={(e) => e.stopPropagation()} ref={modalRef}>
        {/* Sparkles Animation */}
        <div className="modal-sparkles">
          {sparkles.map((sparkle) => (
            <div
              key={sparkle.id}
              className="modal-sparkle"
              style={{
                left: `${sparkle.x}%`,
                top: `${sparkle.y}%`,
                animationDelay: `${sparkle.delay}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>

        {/* Handwritten Love Letter */}
        <div className={`handwritten-letter ${showLetter ? "show" : ""}`}>
          <div className="letter-paper">

            {/* Dynamic Content based on currentPage */}
            <div className="letter-header">
              <h2 className="handwritten-title fade-in-text">
                {letterContent[currentPage].title}
              </h2>
            </div>

            <div className="handwritten-content min-h-[200px]">
              {/* Map through lines for the current page */}
              {letterContent[currentPage].lines.map((line, index) => (
                <p key={index} className="handwritten-line fade-in-text" style={{ fontSize: '1.4rem', lineHeight: '2.2rem' }}>
                  {line}
                </p>
              ))}

              {/* Show Signature only on the last page */}
              {isLastPage && (
                <div className="handwritten-signature fade-in-text">
                  Your sabse pyaraaa,
                  <br />
                  <span className="signature-name">Bunny</span>
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            <div className="letter-navigation">
              <button
                className={`nav-arrow ${currentPage === 0 ? 'disabled' : ''}`}
                onClick={handlePrev}
                disabled={currentPage === 0}
              >
                &#8592; Prev
              </button>

              <span className="page-indicator">
                {currentPage + 1} / {letterContent.length}
              </span>

              <button
                className={`nav-arrow ${isLastPage ? 'disabled' : ''}`}
                onClick={handleNext}
                disabled={isLastPage}
              >
                Next &#8594;
              </button>
            </div>

          </div>
        </div>

        <button className="close-modal" onClick={onClose}>
          ×
        </button>
      </div>
    </div>
  );
};

export default SurpriseModal;