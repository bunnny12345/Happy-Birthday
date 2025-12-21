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
import InBucket from '../assets/childhood pics of u/InBucket.jpeg';
import BabyDedoo from '../assets/childhood pics of u/BabyDedoo.jpeg';
import Bed1 from '../assets/childhood pics of u/Bed1.jpeg';
import Bed2 from '../assets/childhood pics of u/Bed2.jpeg';
import Stairs from '../assets/childhood pics of u/Stairs.jpeg';
import Terrace from '../assets/childhood pics of u/Terrace.jpeg';
import HappyForestMain from '../assets/my fav pics of u/HappyForestMain.jpeg';
import Advaita from '../assets/my fav pics of u/Advaita.jpeg';
import BeforeRElationship from '../assets/my fav pics of u/BeforeRElationship.jpeg';
import Date from '../assets/my fav pics of u/Date.jpeg';
import Ganeshpuja from '../assets/my fav pics of u/Ganesh puja.jpeg';
import HolidaySelfie from '../assets/my fav pics of u/HolidaySelfie.jpeg';
import NescafeSweta from '../assets/my fav pics of u/NescafeSweta.jpeg';
import saraswati from '../assets/my fav pics of u/saraswati puja.jpeg';
import Selfie from '../assets/my fav pics of u/Selfie.jpeg';
import barampur from '../assets/funny pics of u/barampur.jpeg';
import faceMAsk from '../assets/funny pics of u/faceMAsk.jpeg';
import faceMAsk2 from '../assets/funny pics of u/FaceMAsk2.jpeg';
import HeadTatoo from '../assets/funny pics of u/HeadTatoo.jpeg';
import HoliBhang from '../assets/funny pics of u/HoliBhang.jpeg';
import Nescafe from '../assets/funny pics of u/Nescafe.jpeg';
import selfieWithpugi from '../assets/funny pics of u/selfieWithpugi.jpeg';
import sittingOnFLoor from '../assets/funny pics of u/sittingOnFLoor.jpeg';
import VcSS from '../assets/funny pics of u/VcSS.jpeg';
import PUGiVideo from '../assets/funny pics of u/PUGiVideo.mp4';
import bunny from '../assets/things u gave me/Bunny.jpeg';
import BunnyAndFootball from '../assets/things u gave me/BunnyAndFootball.jpeg';
import evilEyesOff from '../assets/things u gave me/evilEyesOff.jpeg';
import hanky from '../assets/things u gave me/hanky.jpeg';
import potrait from '../assets/things u gave me/potrait.jpeg';
import paglubed from '../assets/before relationship/paglubed.jpeg';
import canteen from '../assets/before relationship/canteen.jpeg';
import ganeshpuja1 from '../assets/before relationship/ganeshpuja.jpeg';
import movie from '../assets/before relationship/movie.jpeg';
import paglu from '../assets/before relationship/paglu.mp4';
import tasveer from '../assets/before relationship/tasveer.jpeg';

// Define types for our data structure
interface Slide {
  src: string;
  message: string;
}

interface MainImage {
  src: string;
  caption: string;
  delay: number;
  slides: Slide[];
}

const AnimatedImageGrid: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  // New State for Modal and Slideshow
  const [selectedImage, setSelectedImage] = useState<MainImage | null>(null);
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  
  // Expanded Data Structure with Slides
  const images: MainImage[] = [
    {
      src: happy_forest,
      caption: "You Made My Dreams Come True",
      delay: 0,
      slides: [
        { src: happy_forest, message: "One of our best selfies.I really really love this picture.Also this was one of our best days.U were almost the whole day with me, Ham movie dekhne gaye the and phir happy forest gaye the and phir cafe bhi, i wish i could just relive this day again. and the best part is that I CAN cuz aap to mere hi baby ho, aap jaldi jaldi wapas ajaoooo clg, ham jaenege movie happy forest and everywhere... , kruti coffee, subUrban and also CRPF and also jungle view " },
        { src: advaita, message: "Our First Advaita together.this one is very special. aap pura advaita ke time mere saath hi the, roz sham ko pretty banke ate the, and ham dono roz vibe karte the gaano pe and the pizza was amazing😂. the only sad part was ki aap pretty banke ate itna phir bhi mei apko kissi ni kr pata thaa" },
        { src: duttamanducollegefirstvisit, message: "one of our underrated pictures. actually this day was also very awkward, dutta mandu ku first time dekha heithile 😂😂, bhari tension sei dina samatankara. lekin phirbhi we got a very very good picture, all thanks to Moti ofccc..." },
        { src: etcdance, message: "I really really wanna kiss you here...babyyy aap jab bhi smile karte bohat bohat pyaaree lagteee, eshe hi hamesha smile kiya karooo" },
        { src: vizaghillmandi, message: "DO U remember this day, ofc u do, i guess our first Mandi and a very very memorable day. the day before was full of thoughts ki kya karun kese karun sabb kuch saahi hoga ya nahi, but this day was very good and also i remember i pulled u closer towards me when we were sitting here to have mandi , while you were going forward. that was really cute 😭❤️ " },
        { src: vizagTemple, message: "Our First prayer together after confessing and what a beautiful way to start.mu actually e dina to munda re gote se jau champa phula ta lageibaku unsucessfull chesta ta bhi karuthili😂😂. Ham log Eshe hi mandir jaenge ham age bhi aur bhi bohat sara 😭" },
        { src: mela, message: "This balloon was my first gift to u. may be not a grand gesture or anything, but u kept it for so many days with u and made it very very special. u always make these little things even more special for me. even if i do small small things u make me feel that i have done a really great thing. that makes me really really happy that u genuinely appreciate all my efforts. Thanks to that little girl who sold me this balloon and also thanks to the little boy who brought the change so that i was finally able to buy this from them and Thanks to u for making it even more special" },
        { src: mirrorselfie, message: "Probably one of our best mirror selfie. U just fit so perfectly into me. I love u so much my bachaaaa 😭❤️. Happy birthday to uuuuu" },
        { src: navratri_selfie, message: "Another beautiful day. we danced , actually U DANCED and it was your event and in it u did. u were looking so so beautifulllll this dayyy.AAp bohat jyadaa pretty laag rahe the. haamne dandiyaa khelaa and like all the days jab aap pretty banke ate mene is din bhi apko kiss ni kr paya" },
        { src: jasnEdiwali, message: "This picture is so cuteeeee.... i Just love this coupleee...i wanna have what they have.....O shit ye to ham dono hi hai hehe. kitnaa pyaaraa kiss hai forehead peeee....mein maar jaungaaa dekh keee... itnnaaa pyaraaaa 😭😭😭" },



      ]
    },
    {
      src: InBucket,
      caption: "mera pyaraa bacha ",
      delay: 0.2,
      slides: [
        { src: InBucket, message: "mera pyaraa bacha balti ke andar kitna cute dikh raha 😭❤️. aao abhi doobara tumko balti mei bharke photo lengee.... piche sayad China Mina Baju mei se koi ek haiii... kisko pata tha ki bade hoke aap unke teacher ban jaoge " },
        { src: Stairs, message: "Ei photo ta ei kichi din tale hi dekhau thili 🥹 so cuteee pura chotu sa he ho" },
        { src: Terrace, message: "kete khusi re daudi daudi asuchi mo chua taaaa😭😭😭❤️. eshe bhaag bhag ke mere paas ajaooo, mei apko utha lungaaa and hug kr dunga" },

        { src: Bed2, message: "👉👈wese mei bol raha tha ki aap dooobara eshe baby ni baan jate. pura pyaare baby jese dekh rahe 😭😭. You are my pretty little baby ye ye 😭😭❤️ " },
        { src: Bed1, message: "👉👈actually abhi bhi aap baby hi ho wese dekha jae to, bas thoda sa 1 foot baadi hogayi ho isse hehe cute❤️" },
        { src: BabyDedoo, message: "To mei kya bol raha tha ki, meko esha ek pyara sa baby diladooooooo plzzzzzzzz😭😭❤️. meko bday gift dedoooo ek babyyyy, itna to mei deserve karta huuu. socho haam dono kitne pyaare lagenge ek baby ke saath." }
      ]
    },
    {
      src: HappyForestMain,
      caption: "Pretttttyyyyyyy uuuuuu",
      delay: 0.4,
      slides: [
        { src: HappyForestMain, message: "this may be just a candid image but You are looking so so pretty hereee. and Ei top ta mora almost fav heigalani, and i think ki aap abhi jo blue wala kharide ho ,wo bhi meko bohat acha lagega , i mean ki aap usme bohat acha dikh rahe. Lekin tumne mujhe abhi tak usme photo nai bheja snap ni bheja kissi video nahi  bheja , so i am stil gussa " },
        { src: Advaita, message: "Another candid picture, lekin wohi aap itne pyaare dikh rahe , actually aap to ho hi pretty and sabse pyaaree😭❤️" },
        { src: BeforeRElationship, message: "Hehhehehehe ye pic to apko yaad hi hoga.....😭😭❤️meko itna jyadaaaa pyaar krte the , mere msg ka intezar karte the. i love u babyyyy. wese ek sawal hai. kya aap abhi bhi mere msg ka intezar eshe hi karte? ya meko forgranted le liya hai😤" },
        { src: Date, message: "hamara another beautiful day. and as always aap beautiful day mei beautiful dikh rahe hehe. lekin is beautiful day mei mene apko kissi kr diya tha lift ke andar hehe finally. and aap eshe smile karte to aur bhi 100x jyada pretty dikhte" },
        { src: Ganeshpuja, message: "This was Ganesh puja ig and aap ye blue kurti pehene the, isme bhi bohaatt pyaare lag rahe" },
        { src: NescafeSweta, message: "😭😭❤️khatammm heijibiiiiii, koi itna pyaraaaa kese ho sakataaaaaaaaaa" },
        { src: HolidaySelfie, message: "This is one of my fav picturessss of u, eta jebe ame ghare thile, setebelee tu deithilu, and i have actually kept it as your profile pic in my call log, so jaab bhi aap call karte tab ye ata. meko lagta ki aap eshe haste to bohat bohat pyaare lagte,eshe hi hamesha khus rahoo aappppp aur haste rahoooo mere saathh rahoooo." },
        { src: saraswati, message: "This is also another candid picture and this was on Saraswati puja. ye kurti aap pe acha laag raha thaaa, aap sundarrrr laag rahe the" },
        { src: Selfie, message: "Ye bhi jab mei ghar mri tha aaap bheje the. is baar bhi ghar mei ho lekin kuch ni bhejteeeee, i am very very gussa because of thisssss. This is the same kurti jo aap lubun ki didi ki shaadi mei pehenke aye the , us din bohat bohat pyaare laag rahe the and itna tensed the aap ki kya hoga kese hoga , mere dost kya bolenge, lekin everything went good and u handled everything ache se." }


      ]
    },
    // ... You can add slides for the remaining 3 images here following the same pattern
    {
      src: barampur,
      caption: "Gandu Gandu Baby",
      delay: 0.6,
      slides: [
        { src: barampur, message: "wese mei soch raha tha ki agar saab ache photo hi rakhunga to tum khus ho jaogi jyada, to socha ek gandu photo ka bhi section rakh deta hu hehe😂😂. This first one is decent and cute actually , lekin tum aab age ageto dekho" },
        { src: faceMAsk, message: "😂😂😂😂😂😂😂😂 Most of the pics in this section are given to me by moti. SO all thanksto moti " },
        { src: faceMAsk2, message: "😂😂😂😂eshe hi skincare karo aur pretty ban jao(moti meko aur photo bhejte rahe eshe wale)" },
        { src: HeadTatoo, message: "💀isme to kisi cult jo jadoo tona karte hai wese dikh rahe ho" },
        { src: HoliBhang, message: "First time nisha drabya khaiki basichanti 😂😂. bhaang pike pura khatam, is baar holi mei bhi apko bhaang pila dunga ruko. 2 din tak dead ho jaoge" },
        { src: Nescafe, message: "O shit is section mei ye cute wala photo kahan se agaya. funny thing is ki is din aaap merepe gussa the kyunki mene as always phirse kuch kand kr diya tha hehe." },
        { src: VcSS, message: "ye to abhi recent VC ka hai 😂😂" },
        { src: selfieWithpugi, message: "Pugi ko pakad ke so rahe, meko to kabhi eshe pakad ke ni sote Gandu badmos" },
        { src: sittingOnFLoor, message: "😂😂😂😂Why are u sitting like this on the floor??" },
        { src: PUGiVideo, message: "pugi ko kese kissi kr rahe, meko bhi karoooo 😭❤️" }

      ]
    },
    {
      src: bunny,
      caption: "Sukriyaaaaa baby jaannn",
      delay: 0.8,
      slides: [
         { src: bunny, message: "Baby jaaaannnnnn , this is like the best gift ever that u have given me, aapne pura ek skill sikha jaal bun ne ka 💀(sorry i mean crochet ka) and meko banake diya and this bunny looks so so cuteeee. may be the best thing u could have given me, u r the best. u r very very precious to me and Thank uuuuu " },
         { src: BunnyAndFootball, message: "And aap sabke baare mei sochte ho mere baare mei bhi and bunny ke baare mei bhi, aapko pata hai ki how much i love football so apne meko ek pyaara sa football bhi diya. and bunny ko bhi football pasand hai so wo bi uske saath khelta rehta din bhar" },
         { src: evilEyesOff, message: "meko nazar se bachane keliyeee apne meko ek ye bhi diya hai......aap saab kuch itna acha acha sochke kese dete, mei to kuch soch hi ni pata apke liye kya karun😭😭. Meko kisiki nazar na lage aapko bhi kisiki nazar na lage and humko bhi kisiki nazar na lage " },
         { src: hanky, message: "This bear is so so cute and thank u so much for this hanky and it also marks the date when everything changed for us and ham dono ne confess kr diya finalllyyyyyyyy" },
         { src: potrait, message: "This also shows your efforts , aapne pura mera ek potrait banake diya😭❤️jisme mei as always handsome dikh raha wese wo to meri wajhe se hai kyunki mei to handsome hi hoon and meri pretty baby ne meko aur bhi jyada sundar banaya haiii, kese mil gaye aaap mujhe yaaarrrrrrr😭❤️. itna efforts deteeee." }

      ]
    },
    {
      src: paglubed,
      caption: "How it all started",
      delay: 1.0,
      slides: [
        { src: paglubed, message: "This is the last section and this is a collection of the pictures before we came into a relationship..." },
        { src: canteen, message: "ye wala sayd ganesh puja ka haiii, ham dono pata ni kese hamesha aas paas beth jate the(tumhare dosto ki sazis thi ya meri ye to raaaz hi hai) and baatein karke haste the. " },
        { src: ganeshpuja1, message: "kisko pata tha ki ye sundar si ladki ek din meri gf ho jaegi hehe. pretty laag rahe isme bhiiiii" },
        { src: movie, message: "Our first movie together ig. areeee isme bhi apne mera fav top pehena hai jaannnn, mei kitna saahi dikh raha yarr,saar pe baal bhi jyaada the. o Shit mei doobara apne baare mei chalu hogayaaaa, shut uppp u self obsessed mf bunny. lets continue to the next image " },
        { src: tasveer, message: "This is tasveer ig and kisko pata tha ki iske kuch mahine baad hi ham dono biriyani khane jaenge and phirr relationship mei ajaenge" },
        { src: paglu, message: "hehhehhehehehehehehe pagggluuuuuuuuu babyyyyyyyy . best video everrrrrrr. You are looking pretty...❤️" }
      
      ]
    }
  ];

  const decorativeElements = [
    { emoji: '🌸', top: '10%', left: '5%', delay: 0 },
    { emoji: '💕', top: '15%', left: '85%', delay: 0.5 },
    { emoji: '🦋', top: '25%', left: '15%', delay: 1 },
    { emoji: '✨', top: '35%', left: '90%', delay: 1.5 },
    { emoji: '🌺', top: '45%', left: '8%', delay: 2 },
    { emoji: '💖', top: '55%', left: '92%', delay: 2.5 },
    { emoji: '🌹', top: '65%', left: '12%', delay: 3 },
    { emoji: '🎀', top: '75%', left: '88%', delay: 3.5 },
    { emoji: '🍓', top: '85%', left: '10%', delay: 4 },
    { emoji: '🌟', top: '95%', left: '85%', delay: 4.5 }
  ];
  // Logic to handle opening the modal
  const handleImageClick = (image: MainImage) => {
    setSelectedImage(image);
    setCurrentSlide(0);
  };

  // Logic to close the modal
  const closePopup = () => {
    setSelectedImage(null);
    setCurrentSlide(0);
  };

  // Logic to change slides
  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage && !isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % selectedImage.slides.length);
      setTimeout(() => setIsAnimating(false), 500); // Matches CSS transition time
    }
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage && !isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev - 1 + selectedImage.slides.length) % selectedImage.slides.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  return (
    <div className="animated-image-grid-container">
      <div className="grid-background-decoration">
        {decorativeElements.map((element, index) => (
          <div
            key={index}
            className="floating-decoration"
            style={{
              top: element.top,
              left: element.left,
              animationDelay: `${element.delay}s`
            }}
          >
            {element.emoji}
          </div>
        ))}
      </div>

      <div className="grid-header">
        <h2 className="grid-title">
          <span className="title-line">You Made</span>
          <span className="title-line">My World</span>
          <span className="title-line">Even More</span>
          <span className="title-line">Beautiful</span>
        </h2>
      </div>

      <div className="image-grid">
        {images.map((image, index) => (
          <div
            key={index}
            className={`grid-item ${hoveredIndex === index ? 'hovered' : ''}`}
            style={{ animationDelay: `${image.delay}s` }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleImageClick(image)} // Added Click Handler
          >
            <div className="image-container">
              <img
                src={image.src}
                alt={image.caption}
                className="grid-image"
              />
              <div className="image-overlay">
                <div className="image-hearts">
                  <span className="heart-1">💕</span>
                  <span className="heart-2">💖</span>
                  <span className="heart-3">💕</span>
                </div>
                <p className="image-caption">{image.caption}</p>
                <p className="click-hint">Click to see memories ✨</p>
              </div>
            </div>
            <div className="item-border"></div>
          </div>
        ))}
      </div>

      <div className="grid-message">
        <p className="romantic-message">
          Every picture tells our story, every moment is a treasure 💕
        </p>
      </div>
      {/* POPUP MODAL SECTION */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closePopup}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closePopup}>×</button>
            
            <div className="slideshow-container">
              <div className="slide-image-wrapper">
                 {/* Left Arrow */}
                <button className="nav-button prev" onClick={prevSlide}>&#10094;</button>
                
                {/* --- NEW LOGIC START --- */}
    {selectedImage.slides[currentSlide].src.includes('.mp4') ? (
      <video
        key={selectedImage.slides[currentSlide].src} // Key forces reload on change
        src={selectedImage.slides[currentSlide].src}
        className={`slide-image ${isAnimating ? 'fade' : ''}`}
        controls    /* Adds Play/Pause/Volume buttons */
        autoPlay    /* Starts playing automatically */
        loop        /* Repeats the video */
        playsInline /* Better for mobile support */
      />
    ) : (
      <img 
        src={selectedImage.slides[currentSlide].src} 
        alt="Memory" 
        className={`slide-image ${isAnimating ? 'fade' : ''}`}
      />
    )}
    {/* --- NEW LOGIC END --- */}
                
                {/* Right Arrow */}
                <button className="nav-button next" onClick={nextSlide}>&#10095;</button>
              </div>

              <div className="message-canvas">
                <div className="canvas-decoration">✨</div>
                <p className={`slide-text ${isAnimating ? 'fade-text' : ''}`}>
                  {selectedImage.slides[currentSlide].message}
                </p>
                <div className="slide-indicators">
                  {selectedImage.slides.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`dot ${currentSlide === idx ? 'active' : ''}`}
                    ></span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnimatedImageGrid;