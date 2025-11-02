// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const Carousel = ({ language }) => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const slides = {
//     hindi: [
//       {
//         id: 1,
//         image: 'https://images.pexels.com/photos/8828597/pexels-photo-8828597.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
//         title: 'धार्मिक कार्यक्रम',
//         description: 'हमारे धार्मिक कार्यक्रमों में भाग लें और आध्यात्मिक शांति पाएं'
//       },
//       {
//         id: 2,
//         image: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
//         title: 'सामाजिक सेवा',
//         description: 'समाज की भलाई के लिए हमारे साथ जुड़ें और सेवा करें'
//       },
//       {
//         id: 3,
//         image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
//         title: 'शिक्षा और संस्कार',
//         description: 'युवाओं को संस्कार और शिक्षा प्रदान करना हमारा मिशन है'
//       }
//     ],
//     english: [
//       {
//         id: 1,
//         image: 'https://images.pexels.com/photos/8828597/pexels-photo-8828597.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
//         title: 'Religious Programs',
//         description: 'Join our religious programs and find spiritual peace'
//       },
//       {
//         id: 2,
//         image: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
//         title: 'Social Service',
//         description: 'Join us in serving society for the greater good'
//       },
//       {
//         id: 3,
//         image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600&fit=crop',
//         title: 'Education & Values',
//         description: 'Our mission is to provide education and values to the youth'
//       }
//     ]
//   };

//   const currentSlides = slides[language];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % currentSlides.length);
//     }, 5000);

//     return () => clearInterval(timer);
//   }, [currentSlides.length]);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % currentSlides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + currentSlides.length) % currentSlides.length);
//   };

//   return (
//     <section className="carousel-section">
//       <div className="carousel-container">
//         <div className="carousel-wrapper">
//           {currentSlides.map((slide, index) => (
//             <div
//               key={slide.id}
//               className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
//             >
//               <div className="slide-image">
//                 <img src={slide.image} alt={slide.title} />
//                 <div className="slide-overlay"></div>
//               </div>
//               <div className="slide-content">
//                 <h3>{slide.title}</h3>
//                 <p>{slide.description}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         <button className="carousel-btn prev" onClick={prevSlide}>
//           <ChevronLeft size={24} />
//         </button>
//         <button className="carousel-btn next" onClick={nextSlide}>
//           <ChevronRight size={24} />
//         </button>

//         <div className="carousel-indicators">
//           {currentSlides.map((_, index) => (
//             <button
//               key={index}
//               className={`indicator ${index === currentSlide ? 'active' : ''}`}
//               onClick={() => setCurrentSlide(index)}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Carousel;


// import React, { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react'; // आइकन के लिए


// const slidesData = [
//   {
//     id: 1,
//     // image: bannerImg1,
//     headline: "परशुराम सेना में आपका स्वागत है!",
//     subheadline: "धर्मो रक्षति रक्षितः - जो धर्म की रक्षा करता है, धर्म उसकी रक्षा करता है।",
//     buttonText: "हमसे जुड़ें",
//     buttonLink: "/join-us",
//   },
//   {
//     id: 2,
//     // image: bannerImg2,
//     headline: "अपनी संस्कृति और विरासत का संरक्षण",
//     subheadline: "हम सनातन धर्म के मूल्यों को आगे बढ़ाने के लिए प्रतिबद्ध हैं।",
//     buttonText: "हमारे बारे में",
//     buttonLink: "/about",
//   },
//   {
//     id: 3,
//     // image: bannerImg3,
//     headline: "एकजुटता से ही शक्ति है",
//     subheadline: "आइए, परशुराम सेना के साथ मिलकर राष्ट्र निर्माण में योगदान दें।",
//     buttonText: "गतिविधियाँ देखें",
//     buttonLink: "/activities",
//   },
// ];

// const Carousel = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const goToNextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slidesData.length);
//   };

//   const goToPrevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);
//   };

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };

//   // Auto-play functionality (optional)
//   useEffect(() => {
//     const interval = setInterval(goToNextSlide, 7000); // हर 7 सेकंड में स्लाइड बदलें
//     return () => clearInterval(interval);
//   }, [currentSlide]); // currentSlide बदलने पर इंटरवल रीसेट करें

//   return (
//     <>
//     <style>
//       {
//         `
//         @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&family=Playfair+Display:wght@700&display=swap');

// /* Root Variables for easier theme management */
// :root {
//   --primary-color: #A0522D; /* Saffron/Earth Tones for a Traditional yet Modern Feel */
//   --secondary-color: #8B0000; /* Dark Red/Maroon */
//   --accent-color: #FFD700; /* Gold */
//   --text-light: #FFFFFF;
//   --text-dark: #1F2937;
//   --button-bg: var(--accent-color);
//   --button-text: var(--secondary-color);
//   --overlay-color: rgba(0, 0, 0, 0.5); /* Darker overlay for text readability */
// }

// .carousel-container {
//   width: 100%;
//   height: 550px; /* बढ़ी हुई ऊंचाई */
//   position: relative;
//   overflow: hidden;
//   font-family: 'Noto Sans Devanagari', sans-serif;
//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
//   border-bottom-left-radius: 15px;
//   border-bottom-right-radius: 15px;
// }

// .carousel-slide {
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   background-size: cover;
//   background-position: center;
//   transition: opacity 1.2s ease-in-out; /* Smooth fade transition */
//   opacity: 0;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   text-align: center;
//   color: var(--text-light);
// }

// .carousel-slide.active {
//   opacity: 1;
//   z-index: 1; /* Active slide should be on top */
// }

// .overlay {
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   background-color: var(--overlay-color);
//   z-index: 2;
// }

// .slide-content {
//   position: relative;
//   z-index: 3;
//   max-width: 900px;
//   padding: 20px;
//   text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.7);
// }

// .slide-content h1 {
//   font-family: 'Playfair Display', serif; /* A more elegant font for headlines */
//   font-size: 4.2em; /* बढ़ी हुई फॉन्ट साइज */
//   margin-bottom: 20px;
//   font-weight: 700;
//   letter-spacing: 1.5px;
//   line-height: 1.2;
// }

// .slide-content p {
//   font-size: 1.6em; /* बढ़ी हुई फॉन्ट साइज */
//   margin-bottom: 40px;
//   line-height: 1.5;
//   font-weight: 400;
//   max-width: 700px;
//   margin-left: auto;
//   margin-right: auto;
// }

// .cta-button {
//   background-color: var(--button-bg);
//   color: var(--button-text);
//   padding: 16px 35px;
//   border: none;
//   border-radius: 50px; /* Pill-shaped button */
//   font-size: 1.3em;
//   font-weight: 700;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
//   text-decoration: none; /* Remove underline from link */
//   display: inline-block; /* Allow padding and shadow */
// }

// .cta-button:hover {
//   background-color: #e6b800; /* Slightly darker gold */
//   transform: translateY(-3px);
//   box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
// }

// /* Navigation Buttons (Arrows) */
// .nav-button {
//   position: absolute;
//   top: 50%;
//   transform: translateY(-50%);
//   background: rgba(0, 0, 0, 0.4);
//   color: white;
//   border: none;
//   padding: 15px;
//   border-radius: 50%;
//   cursor: pointer;
//   z-index: 10;
//   transition: background-color 0.3s ease, transform 0.3s ease;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }

// .nav-button:hover {
//   background: rgba(0, 0, 0, 0.7);
//   transform: translateY(-50%) scale(1.1);
// }

// .nav-button.prev {
//   left: 20px;
// }

// .nav-button.next {
//   right: 20px;
// }

// /* Carousel Dots */
// .carousel-dots {
//   position: absolute;
//   bottom: 20px;
//   left: 50%;
//   transform: translateX(-50%);
//   z-index: 10;
//   display: flex;
//   gap: 10px;
// }

// .dot {
//   width: 12px;
//   height: 12px;
//   background: rgba(255, 255, 255, 0.5);
//   border: 1px solid rgba(0, 0, 0, 0.2);
//   border-radius: 50%;
//   cursor: pointer;
//   transition: all 0.3s ease;
// }

// .dot.active {
//   background: var(--accent-color); /* Active dot in gold */
//   border-color: var(--accent-color);
//   transform: scale(1.2);
// }

// .dot:hover {
//   background: rgba(255, 255, 255, 0.8);
// }

// /* Responsive Design */
// @media (max-width: 1024px) {
//   .carousel-container {
//     height: 480px;
//   }
//   .slide-content h1 {
//     font-size: 3.5em;
//   }
//   .slide-content p {
//     font-size: 1.4em;
//   }
//   .cta-button {
//     font-size: 1.1em;
//     padding: 14px 30px;
//   }
// }

// @media (max-width: 768px) {
//   .carousel-container {
//     height: 400px;
//     border-bottom-left-radius: 10px;
//     border-bottom-right-radius: 10px;
//   }
//   .slide-content h1 {
//     font-size: 2.8em;
//     margin-bottom: 15px;
//   }
//   .slide-content p {
//     font-size: 1.2em;
//     margin-bottom: 30px;
//   }
//   .cta-button {
//     font-size: 1em;
//     padding: 12px 25px;
//   }
//   .nav-button {
//     padding: 10px;
//     font-size: 20px;
//   }
//   .nav-button.prev {
//     left: 10px;
//   }
//   .nav-button.next {
//     right: 10px;
//   }
//   .carousel-dots {
//     bottom: 15px;
//     gap: 8px;
//   }
//   .dot {
//     width: 10px;
//     height: 10px;
//   }
// }

// @media (max-width: 480px) {
//   .carousel-container {
//     height: 350px;
//   }
//   .slide-content h1 {
//     font-size: 2em;
//     margin-bottom: 10px;
//   }
//   .slide-content p {
//     font-size: 1em;
//     margin-bottom: 20px;
//     max-width: 90%;
//   }
//   .cta-button {
//     font-size: 0.9em;
//     padding: 10px 20px;
//   }
//   .nav-button {
//     display: none; /* On very small screens, hide arrows */
//   }
//   .carousel-dots {
//     bottom: 10px;
//   }
// }`
//       }
//     </style>
//     <div className="carousel-container">
//       {slidesData.map((slide, index) => (
//         <div
//           key={slide.id}
//           className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
//           style={{ backgroundImage: `url(${slide.image})` }}
//         >
//           <div className="overlay"></div>
//           <div className="slide-content">
//             <h1>{slide.headline}</h1>
//             <p>{slide.subheadline}</p>
//             <a href={slide.buttonLink} className="cta-button">
//               {slide.buttonText}
//             </a>
//           </div>
//         </div>
//       ))}

//       <button className="nav-button prev" onClick={goToPrevSlide} aria-label="पिछली स्लाइड">
//         <ChevronLeft size={32} />
//       </button>
//       <button className="nav-button next" onClick={goToNextSlide} aria-label="अगली स्लाइड">
//         <ChevronRight size={32} />
//       </button>

//       <div className="carousel-dots">
//         {slidesData.map((_, index) => (
//           <button
//             key={index}
//             className={`dot ${index === currentSlide ? 'active' : ''}`}
//             onClick={() => goToSlide(index)}
//             aria-label={`स्लाइड ${index + 1} पर जाएं`}
//           ></button>
//         ))}
//       </div>
//     </div></>
//   );
// };

// export default Carousel;

// import React, { useState, useEffect } from 'react';
// import { FaHandshake, FaInfoCircle, FaArrowRight } from 'react-icons/fa';

// const PremiumWelcomeBanner = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
  
//   // Simulating multiple slides for carousel functionality
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % 3);
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="premium-hero-carousel">
//       <style jsx>{`
//         @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@300;400;500;600;700&family=Playfair+Display:wght@700;800;900&family=Cinzel:wght@600;700&display=swap');
        
//         :root {
//           --primary-gold: #FFD700;
//           --deep-gold: #D4AF37;
//           --light-gold: #FFE55C;
//           --dark-maroon: #8B0000;
//           --deep-maroon: #640D14;
//           --light-maroon: #9D2235;
//           --text-light: #FFFFFF;
//           --text-dark: #1F2937;
//           --overlay-dark: rgba(0, 0, 0, 0.7);
//           --overlay-gradient-start: rgba(0, 0, 0, 0.8);
//           --overlay-gradient-end: rgba(0, 0, 0, 0.5);
//           --border-radius-lg: 15px;
//           --spacing-unit: 8px;
//           --transition-slow: 0.5s ease;
//           --transition-fast: 0.3s ease;
//         }
        
//         .premium-hero-carousel {
//           width: 100%;
//           height: 100vh;
//           max-height: 800px;
//           position: relative;
//           overflow: hidden;
//           border-bottom-left-radius: var(--border-radius-lg);
//           border-bottom-right-radius: var(--border-radius-lg);
//           box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
//         }
        
//         .slide {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           opacity: 0;
//           transition: opacity var(--transition-slow);
//           background: linear-gradient(115deg, var(--deep-maroon) 0%, var(--dark-maroon) 100%);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           background-size: cover;
//           background-position: center;
//         }
        
//         .slide::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: radial-gradient(circle at 20% 50%, rgba(139, 0, 0, 0.3) 0%, rgba(100, 13, 20, 0.8) 100%);
//         }
        
//         .slide.active {
//           opacity: 1;
//           z-index: 1;
//         }
        
//         .slide-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(135deg, var(--overlay-gradient-start), var(--overlay-gradient-end));
//           z-index: 1;
//         }
        
//         .hero-content-wrapper {
//           position: relative;
//           z-index: 2;
//           max-width: 1000px;
//           padding: calc(var(--spacing-unit) * 6);
//           text-align: center;
//           opacity: 0;
//           transform: translateY(30px);
//           transition: all var(--transition-slow);
//         }
        
//         .slide.active .hero-content-wrapper {
//           opacity: 1;
//           transform: translateY(0);
//         }
        
//         .hero-title {
//           font-family: 'Cinzel', 'Playfair Display', serif;
//           font-size: 5.5em;
//           margin: 0 0 calc(var(--spacing-unit) * 2) 0;
//           font-weight: 900;
//           letter-spacing: 3px;
//           line-height: 1.1;
//           text-shadow: 3px 3px 10px rgba(0, 0, 0, 0.8);
//           background: linear-gradient(45deg, var(--primary-gold) 30%, var(--light-gold) 70%);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           position: relative;
//           display: inline-block;
//         }
        
//         .hero-title::after {
//           content: '';
//           position: absolute;
//           bottom: -15px;
//           left: 50%;
//           transform: translateX(-50%);
//           width: 100px;
//           height: 4px;
//           background: linear-gradient(90deg, transparent, var(--primary-gold), transparent);
//           border-radius: 2px;
//         }
        
//         .hero-subtitle {
//           font-family: 'Playfair Display', serif;
//           font-size: 1.8em;
//           margin: calc(var(--spacing-unit) * 4) 0 calc(var(--spacing-unit) * 4) 0;
//           font-weight: 500;
//           line-height: 1.4;
//           text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.7);
//           color: #F8F8F8;
//           position: relative;
//           padding: 0 20px;
//         }
        
//         .hero-subtitle::before, .hero-subtitle::after {
//           content: '"';
//           font-size: 1.5em;
//           color: var(--primary-gold);
//           position: relative;
//           top: 5px;
//         }
        
//         .hero-description {
//           font-family: 'Noto Sans Devanagari', sans-serif;
//           font-size: 1.25em;
//           max-width: 800px;
//           margin: 0 auto calc(var(--spacing-unit) * 6) auto;
//           line-height: 1.7;
//           font-weight: 300;
//           text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.6);
//           color: #E0E0E0;
//           padding: 0 20px;
//         }
        
//         .hero-buttons {
//           display: flex;
//           gap: calc(var(--spacing-unit) * 4);
//           justify-content: center;
//           margin-top: calc(var(--spacing-unit) * 6);
//         }
        
//         .cta-button {
//           padding: 18px 45px;
//           border-radius: 50px;
//           font-size: 1.2em;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all var(--transition-fast);
//           text-decoration: none;
//           box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
//           position: relative;
//           overflow: hidden;
//           font-family: 'Noto Sans Devanagari', sans-serif;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           z-index: 1;
//         }
        
//         .cta-button::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
//           transition: left 0.7s ease;
//           z-index: -1;
//         }
        
//         .cta-button:hover::before {
//           left: 100%;
//         }
        
//         .primary-cta {
//           background-color: var(--primary-gold);
//           color: var(--dark-maroon);
//           border: 2px solid var(--primary-gold);
//         }
        
//         .primary-cta:hover {
//           background-color: var(--deep-gold);
//           transform: translateY(-5px) scale(1.05);
//           box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
//         }
        
//         .secondary-cta {
//           background-color: transparent;
//           color: var(--text-light);
//           border: 2px solid var(--primary-gold);
//         }
        
//         .secondary-cta:hover {
//           background-color: rgba(255, 215, 0, 0.1);
//           transform: translateY(-5px) scale(1.05);
//           box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
//         }
        
//         .carousel-indicators {
//           position: absolute;
//           bottom: 30px;
//           left: 50%;
//           transform: translateX(-50%);
//           display: flex;
//           gap: 15px;
//           z-index: 3;
//         }
        
//         .indicator {
//           width: 12px;
//           height: 12px;
//           border-radius: 50%;
//           background-color: rgba(255, 255, 255, 0.5);
//           cursor: pointer;
//           transition: all var(--transition-fast);
//         }
        
//         .indicator.active {
//           background-color: var(--primary-gold);
//           transform: scale(1.3);
//           box-shadow: 0 0 10px var(--primary-gold);
//         }
        
//         .decorative-elements {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           pointer-events: none;
//           z-index: 1;
//         }
        
//         .decorative-element {
//           position: absolute;
//           opacity: 0.15;
//           color: var(--primary-gold);
//           font-size: 24px;
//         }
        
//         .element-1 {
//           top: 10%;
//           left: 5%;
//           transform: rotate(-15deg);
//         }
        
//         .element-2 {
//           bottom: 15%;
//           right: 8%;
//           transform: rotate(15deg);
//         }
        
//         .element-3 {
//           top: 20%;
//           right: 10%;
//           font-size: 32px;
//         }
        
//         .element-4 {
//           bottom: 25%;
//           left: 7%;
//           font-size: 28px;
//         }
        
//         .floating-shape {
//           position: absolute;
//           border: 2px solid rgba(255, 215, 0, 0.2);
//           border-radius: 50%;
//           pointer-events: none;
//         }
        
//         .shape-1 {
//           width: 100px;
//           height: 100px;
//           top: 15%;
//           right: 15%;
//           animation: float 15s ease-in-out infinite;
//         }
        
//         .shape-2 {
//           width: 70px;
//           height: 70px;
//           bottom: 20%;
//           left: 10%;
//           animation: float 12s ease-in-out infinite reverse;
//         }
        
//         @keyframes float {
//           0% {
//             transform: translate(0, 0) rotate(0deg);
//           }
//           50% {
//             transform: translate(10px, 15px) rotate(180deg);
//           }
//           100% {
//             transform: translate(0, 0) rotate(360deg);
//           }
//         }
        
//         /* Responsive Design */
//         @media (max-width: 1200px) {
//           .hero-title {
//             font-size: 4.5em;
//           }
//         }
        
//         @media (max-width: 1024px) {
//           .premium-hero-carousel {
//             height: 90vh;
//           }
//           .hero-title {
//             font-size: 4em;
//           }
//           .hero-subtitle {
//             font-size: 1.6em;
//           }
//         }
        
//         @media (max-width: 768px) {
//           .premium-hero-carousel {
//             height: 80vh;
//             border-bottom-left-radius: 10px;
//             border-bottom-right-radius: 10px;
//           }
//           .hero-content-wrapper {
//             padding: calc(var(--spacing-unit) * 4);
//           }
//           .hero-title {
//             font-size: 3.2em;
//             letter-spacing: 2px;
//           }
//           .hero-subtitle {
//             font-size: 1.4em;
//             margin: calc(var(--spacing-unit) * 3) 0;
//           }
//           .hero-description {
//             font-size: 1.1em;
//             max-width: 90%;
//             margin-bottom: calc(var(--spacing-unit) * 4);
//           }
//           .hero-buttons {
//             flex-direction: column;
//             gap: calc(var(--spacing-unit) * 3);
//             margin-top: calc(var(--spacing-unit) * 4);
//           }
//           .cta-button {
//             width: 80%;
//             max-width: 300px;
//             margin: 0 auto;
//             padding: 16px 35px;
//             font-size: 1.1em;
//           }
//         }
        
//         @media (max-width: 480px) {
//           .premium-hero-carousel {
//             height: 75vh;
//           }
//           .hero-title {
//             font-size: 2.5em;
//           }
//           .hero-subtitle {
//             font-size: 1.2em;
//             margin: calc(var(--spacing-unit) * 2) 0;
//           }
//           .hero-description {
//             font-size: 1em;
//             margin-bottom: calc(var(--spacing-unit) * 3);
//           }
//           .cta-button {
//             width: 90%;
//             font-size: 1em;
//             padding: 14px 30px;
//           }
//           .carousel-indicators {
//             bottom: 20px;
//           }
//         }
//       `}</style>
      
//       <div className="slide active">
//         <div className="slide-overlay"></div>
//         <div className="decorative-elements">
//           <div className="decorative-element element-1">🕉️</div>
//           <div className="decorative-element element-2">⚔️</div>
//           <div className="decorative-element element-3">🙏</div>
//           <div className="decorative-element element-4">🔱</div>
//           <div className="floating-shape shape-1"></div>
//           <div className="floating-shape shape-2"></div>
//         </div>
//         <div className="hero-content-wrapper">
//           <h1 className="hero-title">परशुराम सेना</h1>
//           <p className="hero-subtitle">धर्मो रक्षति रक्षितः - जो धर्म की रक्षा करता है, धर्म उसकी रक्षा करता है।</p>
//           <p className="hero-description">
//             हम सनातन संस्कृति के उत्थान, सामाजिक सद्भाव और राष्ट्र निर्माण के लिए समर्पित हैं।
//             आइए, हमारे साथ मिलकर एक सशक्त और समृद्ध समाज का निर्माण करें।
//           </p>
//           <div className="hero-buttons">
//             <a href="/join-us" className="cta-button primary-cta">
//               <FaHandshake /> हमसे जुड़ें <FaArrowRight />
//             </a>
//             <a href="/about-us" className="cta-button secondary-cta">
//               <FaInfoCircle /> अधिक जानें
//             </a>
//           </div>
//         </div>
//       </div>
      
//       <div className="carousel-indicators">
//         <div className="indicator active"></div>
//         <div className="indicator"></div>
//         <div className="indicator"></div>
//       </div>
//     </div>
//   );
// };

// export default PremiumWelcomeBanner;

import React from 'react';
import { FaHandshake, FaInfoCircle, FaUsers, FaCalendarAlt, FaMapMarkerAlt, FaPlay } from 'react-icons/fa';
import img from '../assets/parshuram.jpg'
import {Link }from 'react-router-dom'

const ParshuramSenaWebsite = () => {
  return (
    <div className="parshuram-sena-container">
      {/* Hero Section with Lord Parshuram */}
      <header className="parshuram-hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>परशुराम सेना</h1>
            <p className="tagline">धर्मो रक्षति रक्षितः</p>
            <p className="description">
              सनातन संस्कृति की रक्षा, समाज कल्याण और राष्ट्र निर्माण के लिए समर्पित
            </p>
            <div className="cta-buttons">
              <button className="cta-primary">
                <FaHandshake /><Link to ='/signup'>सदस्य बनें</Link> 
              </button>
              {/* <button className="cta-secondary">
                <FaInfoCircle /> और जानें
              </button> */}
            </div>
          </div>
          <div className="hero-image">
            <img 
src={img}              alt="भगवान परशुराम" 
              className="parshuram-img"
            />
            <div className="image-frame"></div>
          </div>
        </div>
        {/* <div className="hero-overlay"></div> */}
      </header>

 

     

      <style jsx>{`
        /* Base Styles */
        .parshuram-sena-container {
          font-family: 'Segoe UI', 'Noto Sans Devanagari', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
          line-height: 1.6;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        /* Hero Section */
        .parshuram-hero {
          position: relative;
          min-height: 90vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #8B0000 0%, #640D14 100%);
          overflow: hidden;
          padding: 0 20px;
        }
        
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffd700' fill-opacity='0.1' fill-rule='evenodd'/%3E%3C/svg%3E");
          opacity: 0.3;
        }
        
        .hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          gap: 40px;
        }
        
        .hero-text {
          flex: 1;
          color: white;
          max-width: 600px;
        }
        
        .hero-text h1 {
          font-size: 4rem;
          margin-bottom: 10px;
          font-weight: 800;
          color: #FFD700;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
        }
        
        .tagline {
          font-size: 1.8rem;
          margin-bottom: 20px;
          color: #FFE55C;
          font-weight: 500;
        }
        
        .description {
          font-size: 1.2rem;
          margin-bottom: 30px;
          line-height: 1.6;
        }
        
        .cta-buttons {
          display: flex;
          gap: 20px;
        }
        
        .cta-primary, .cta-secondary {
          padding: 15px 30px;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .cta-primary {
          background: #FFD700;
          color: #8B0000;
          border: none;
        }
        
        .cta-primary:hover {
          background: #E5BF00;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        
        .cta-secondary {
          background: transparent;
          color: white;
          border: 2px solid #FFD700;
        }
        
        .cta-secondary:hover {
          background: rgba(255, 215, 0, 0.1);
          transform: translateY(-3px);
        }
        
        .hero-image {
          flex: 1;
          display: flex;
          justify-content: center;
          position: relative;
        }
        
        .parshuram-img {
          max-height: 600px;
          width: auto;
          z-index: 3;
          position: relative;
          filter: drop-shadow(0 0 25px rgba(255, 215, 0, 0.5));
        }
        
        .image-frame {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 350px;
          height: 500px;
          border: 3px solid #FFD700;
          border-radius: 10px;
          z-index: 2;
          box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
        }
        
     
       
        
        
        
        /* Responsive Design */
        @media (max-width: 992px) {
          .hero-content {
            flex-direction: column;
            text-align: center;
          }
          
          .hero-text {
            max-width: 100%;
          }
          
          .hero-text h1 {
            font-size: 3rem;
          }
          
          .cta-buttons {
            justify-content: center;
          }
          
          .community-grid {
            grid-template-columns: 1fr;
          }
          
          .parshuram-img {
            max-height: 400px;
          }
          
          .image-frame {
            width: 280px;
            height: 400px;
          }
        }
        
        @media (max-width: 768px) {
          .hero-text h1 {
            font-size: 2.5rem;
          }
          
          .tagline {
            font-size: 1.4rem;
          }
          
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          
          .stats-container {
            grid-template-columns: 1fr;
          }
          
         
        }
        
        @media (max-width: 576px) {
          .parshuram-hero {
            min-height: 80vh;
          }
          
          .hero-text h1 {
            font-size: 2rem;
          }
          
          .parshuram-img {
            max-height: 300px;
          }
          
          .image-frame {
            width: 220px;
            height: 320px;
          }
        }
      `}</style>
    </div>
  );
};

export default ParshuramSenaWebsite;