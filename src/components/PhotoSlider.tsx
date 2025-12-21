
import React, { useState, useEffect } from 'react';
import happy_forest from '../assets/My fav pics of us/happy_forest.jpeg';
import mela from '../assets/My fav pics of us/mela.jpeg';
import ganeshpuja from '../assets/My fav pics of us/ganeshpuja.jpeg';
import mirrorselfie from '../assets/My fav pics of us/mirrorselfie.jpeg';
import navratri2 from '../assets/My fav pics of us/navratri2.jpeg';
import vizagTemple from '../assets/My fav pics of us/vizagTemple.jpeg';
import duttamanducollege from '../assets/My fav pics of us/duttamanducollege.jpeg';
import vizag_beach from '../assets/My fav pics of us/vizag_beach.jpeg';
import vizaghill from '../assets/My fav pics of us/vizaghill.jpeg';
import vizaghillmandi from '../assets/My fav pics of us/vizaghillmandi.jpeg';
import navratri_selfie from '../assets/My fav pics of us/navratri_selfie.jpeg';
import advaita from '../assets/My fav pics of us/advaita.jpeg';
import duttamanducollegefirstvisit from '../assets/My fav pics of us/duttamanducollegefirstvisit.jpeg';
import etcdance from '../assets/My fav pics of us/etcdance.jpeg';
import holi from '../assets/My fav pics of us/holi.jpeg';
import jasnEdiwali from '../assets/My fav pics of us/jasnEdiwali.jpeg';
const PhotoSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Placeholder images - replace with your actual photos
  const photos = [
     vizagTemple,
    vizag_beach,
    vizaghill,
    vizaghillmandi,
    happy_forest,
    advaita,
    mela,
    ganeshpuja,
    mirrorselfie,
    navratri2,
   
    navratri_selfie,
    
    duttamanducollegefirstvisit,
    etcdance,
    holi,
    jasnEdiwali

];


  const captions = [
    "Our first prayer together",
    "Life shifts like waves",
    "A future together",
    "MANDI KHAO",
    "My Favourite picture",
    "Our first Advaita",
    "My first gift to u",
    "❤️",
    "Our Best Mirror Selfie",
    "You are looking so prettyyyy",
    "I love u ❤️",
    "Awkward dutta mandu day 😂",
    "I wanna kiss u",
    "Happy Holiiii 😂",
    "❤️"

  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % photos.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <div className="photo-slider-container">
      <h2 className="slider-title">Our Beautiful Memories</h2>
      <div className="slider-wrapper">
        <div className="slider-content">
          <div className="photo-frame">
            <img 
              src={photos[currentSlide]} 
              alt={captions[currentSlide]}
              className="slider-image slider-image-animated"
              key={currentSlide}
            />
            <div className="photo-overlay">
              <p className="photo-caption">{captions[currentSlide]}</p>
            </div>
          </div>
        </div>
        
        <div className="slider-dots">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`slider-dot ${currentSlide === index ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoSlider;
