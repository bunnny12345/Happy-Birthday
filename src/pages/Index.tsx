import { useState, useEffect, useRef } from 'react';
import IntroScreen from '../components/IntroScreen';
import HeartAnimation from '../components/HeartAnimation';
import FloatingText from '../components/FloatingText';
import LoveLetter from '../components/LoveLetter';
import PhotoSlider from '../components/PhotoSlider';
import SurpriseButton from '../components/SurpriseButton';
import ParticleHeart from '../components/ParticleHeart';
import SurpriseModal from '../components/SurpriseModal';
import FlowerPetals from '../components/FlowerPetals';
import SweetQuotes from '../components/SweetQuotes';
import AnimatedImageGrid from '../components/AnimatedImageGrid';
import HappyBirthday from '../assets/Music/HappyBirthday.mp3';

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [showSurprise, setShowSurprise] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);

  // Create a reference to the audio element
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initial attempt (often blocked by browser, but we keep it just in case)
  useEffect(() => {
    const playMusic = async () => {
      if (audioRef.current) {
        audioRef.current.volume = 0.4;
        try {
          await audioRef.current.play();
          setMusicPlaying(true);
        } catch (error) {
          console.log("Autoplay blocked, waiting for interaction");
          setMusicPlaying(false);
        }
      }
    };
    playMusic();
  }, []);

  const handleMusicToggle = () => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setMusicPlaying(!musicPlaying);
    }
  };

  const handleEnterSite = () => {
    // 1. Play Music FIRST (While audioRef is definitely mounted)
    if (audioRef.current) {
        audioRef.current.volume = 0.5;
        const playPromise = audioRef.current.play();
        
        if (playPromise !== undefined) {
            playPromise
            .then(() => {
                setMusicPlaying(true);
            })
            .catch(error => {
                console.log("Playback failed:", error);
            });
        }
    }

    // 2. Then remove the intro screen
    setShowIntro(false);
  };

  const handleSurpriseClick = () => {
    setShowSurprise(true);
    setShowModal(true);
  };

  return (
    <>
      {/* --- AUDIO ELEMENT (Moved Outside) --- */}
      {/* This ensures the audio tag exists even when IntroScreen is showing */}
      <audio ref={audioRef} loop>
        <source src={HappyBirthday} type="audio/mpeg" />
      </audio>

      {/* --- CONDITIONAL RENDERING --- */}
      {showIntro ? (
        <IntroScreen onEnter={handleEnterSite} />
      ) : (
        <div className="min-h-screen relative overflow-hidden romantic-bg">
          {/* Flower Petals */}
          <FlowerPetals />
          
          {/* Animated Background Elements */}
          <div className="floating-hearts">
            {[...Array(15)].map((_, i) => (
              <div key={i} className={`heart heart-${i + 1}`}>💖</div>
            ))}
          </div>
          
          {/* Balloons */}
          <div className="floating-balloons">
            {[...Array(15)].map((_, i) => (
              <div key={i} className={`party-balloon bal-${i + 1}`}>🎈</div>
            ))}
          </div>
          
          <div className="twinkling-stars">
            {[...Array(20)].map((_, i) => (
              <div key={i} className={`star star-${i + 1}`}>✨</div>
            ))}
          </div>

          {/* Sweet Quotes */}
          <SweetQuotes />

          {/* Music Control */}
          <button 
            onClick={handleMusicToggle}
            className="fixed top-4 right-4 z-50 bg-pink-500/20 backdrop-blur-sm rounded-full p-3 text-white hover:bg-pink-500/30 transition-all duration-300"
          >
            {musicPlaying ? '🎵' : '🔇'}
          </button>

          {/* Main Content */}
          <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 page-enter">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <HeartAnimation />
              <FloatingText />
            </div>

            {/* Love Letter Section */}
            <div className="w-full max-w-4xl mb-12">
              <LoveLetter />
            </div>

            {/* Photo Slider Section */}
            <div className="w-full max-w-4xl mb-12">
              <PhotoSlider />
            </div>

            {/* Animated Image Grid Section */}
            <div className="w-full max-w-6xl mb-12">
              <AnimatedImageGrid />
            </div>

            {/* Surprise Button */}
            <div className="mb-12">
              <SurpriseButton onReveal={handleSurpriseClick} />
            </div>

            {/* Surprise Animation */}
            {showSurprise && !showModal && <ParticleHeart />}
          </div>

          {/* Surprise Modal */}
          <SurpriseModal isOpen={showModal} onClose={() => setShowModal(false)} />
        </div>
      )}
    </>
  );
};

export default Index;