
// import React, { useEffect } from "react";

// const TestimonialSlider = () => {
//   useEffect(() => {
//     const multipleCardCarousel = document.querySelector("#carouselExampleControls");

//     if (window.matchMedia("(min-width: 576px)").matches) {
//       var carouselWidth = document.querySelector(".carousel-inner").scrollWidth;
//       var cardWidth = document.querySelector(".carousel-item").offsetWidth;
//       var scrollPosition = 0;

//       const nextBtn = document.querySelector(
//         "#carouselExampleControls .carousel-control-next"
//       );
//       const prevBtn = document.querySelector(
//         "#carouselExampleControls .carousel-control-prev"
//       );

//       nextBtn.addEventListener("click", () => {
//         if (scrollPosition < carouselWidth - cardWidth * 3) {
//           scrollPosition += cardWidth;
//           document.querySelector(".carousel-inner").scrollTo({
//             left: scrollPosition,
//             behavior: "smooth",
//           });
//         }
//       });

//       prevBtn.addEventListener("click", () => {
//         if (scrollPosition > 0) {
//           scrollPosition -= cardWidth;
//           document.querySelector(".carousel-inner").scrollTo({
//             left: scrollPosition,
//             behavior: "smooth",
//           });
//         }
//       });
//     } else {
//       multipleCardCarousel.classList.add("slide");
//     }
//   }, []);

//   return (
//     <div className="testimonial-slider">
//       <div id="carouselExampleControls" className="carousel carousel-dark">
//         <div className="container-fluid">
//           <div className="row">
//             {/* Left Side Title + Buttons */}
//             <div className="col-md-4">
//               <div className="testimonial-title">
//                 <i className="bi bi-quote display-1"></i>
//                 <h2 className="fw-bold display-6">परशुराम सेना के विचार</h2>
//                 <p className="lead">
//                   "धर्म की रक्षा और समाज की सेवा ही हमारा संकल्प है।"
//                 </p>
//               </div>
//               <button
//                 className="carousel-control-prev"
//                 type="button"
//                 data-bs-target="#carouselExampleControls"
//                 data-bs-slide="prev"
//               >
//                 <span
//                   className="carousel-control-prev-icon"
//                   aria-hidden="true"
//                 ></span>
//                 <span className="visually-hidden">पिछला</span>
//               </button>
//               <button
//                 className="carousel-control-next"
//                 type="button"
//                 data-bs-target="#carouselExampleControls"
//                 data-bs-slide="next"
//               >
//                 <span
//                   className="carousel-control-next-icon"
//                   aria-hidden="true"
//                 ></span>
//                 <span className="visually-hidden">अगला</span>
//               </button>
//             </div>

//             {/* Right Side Carousel */}
//             <div className="col-md-8">
//               <div className="carousel-inner">
//                 {[1, 2, 3, 4, 5, 6].map((num, idx) => (
//                   <div
//                     key={num}
//                     className={`carousel-item ${idx === 0 ? "active" : ""}`}
//                   >
//                     <div className="card">
//                       <div className="img-wrapper">
//                         <img
//                           src={`https://codingyaar.com/wp-content/uploads/headshot-${num}-scaled.jpg`}
//                           className="d-block w-100"
//                           alt={`सदस्य ${num}`}
//                         />
//                       </div>
//                       <div className="card-body">
//                         <h5 className="card-title">सदस्य {num}</h5>
//                         <p className="card-text">
//                           "हम सब मिलकर परशुराम जी के आदर्शों पर चलने का प्रयास करते हैं।"
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Inline CSS */}
//       <style>{`
//         .testimonial-slider { 
//           background-color: #ff8800; /* Orange */
//           padding: 2em 2em 3em;
//           font-family: "Noto Sans Devanagari", sans-serif;
//         }
//         .testimonial-title {
//           color: #fff;
//         }
//         .testimonial-title h2 {
//           padding-left: 0.2em;
//         }
//         .testimonial-title p {
//           font-size: 1.1rem;
//           margin-top: 0.5em;
//           color: #fff3cd;
//         }
//         .card {
//           margin: 0 0.5em;
//           box-shadow: 2px 6px 8px 0 rgba(22, 22, 26, 0.18);
//           border: none;
//           height: 100%;
//         }
//         .card-body {
//           text-align: center;
//           font-size: 1rem;
//         }
//         .carousel-control-prev,
//         .carousel-control-next {
//           background-color: #fff;
//           width: 3em;
//           height: 3em;
//           border-radius: 50%;
//           top: 60%;
//           transform: translateY(-50%);
//         }
//         @media (min-width: 576px) {
//           .carousel-item {
//             margin-right: 0;
//             flex: 0 0 50%;
//             display: block;
//           }
//           .carousel-inner {
//             display: flex;
//           }
//         }
//         @media (min-width: 768px) {
//           .carousel-inner {
//             padding: 1em;
//           }
//           .carousel-control-prev,
//           .carousel-control-next {
//             opacity: 1;
//             position: absolute;
//             left: 1em;
//             top: 90%;
//             transform: translateY(-50%);
//           }
//           .carousel-control-next {
//             left: 5em;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default TestimonialSlider;

// import React, { useEffect } from "react";


// import img4 from "../assets/img4.jpeg";
// import img1 from "../assets/img1.jpeg";
// import img2 from "../assets/img2.jpeg";
// import img3 from "../assets/img3.jpeg";



// const TestimonialSlider = () => {
//   useEffect(() => {
//     const multipleCardCarousel = document.querySelector("#carouselExampleControls");

//     if (window.matchMedia("(min-width: 576px)").matches) {
//       var carouselWidth = document.querySelector(".carousel-inner").scrollWidth;
//       var cardWidth = document.querySelector(".carousel-item").offsetWidth;
//       var scrollPosition = 0;

//       const nextBtn = document.querySelector(
//         "#carouselExampleControls .carousel-control-next"
//       );
//       const prevBtn = document.querySelector(
//         "#carouselExampleControls .carousel-control-prev"
//       );

//       nextBtn.addEventListener("click", () => {
//         if (scrollPosition < carouselWidth - cardWidth * 3) {
//           scrollPosition += cardWidth;
//           document.querySelector(".carousel-inner").scrollTo({
//             left: scrollPosition,
//             behavior: "smooth",
//           });
//         }
//       });

//       prevBtn.addEventListener("click", () => {
//         if (scrollPosition > 0) {
//           scrollPosition -= cardWidth;
//           document.querySelector(".carousel-inner").scrollTo({
//             left: scrollPosition,
//             behavior: "smooth",
//           });
//         }
//       });
//     } else {
//       multipleCardCarousel.classList.add("slide");
//     }
//   }, []);

//   // local images + testimonial data array
//   const testimonials = [
//      { id: 4, img: img4, name: "", text: "आदर्शों के मार्ग पर चलना ही सच्ची भक्ति है।" },
//     // { id: 1, img: img1, name: "", text: "हम सब मिलकर परशुराम जी के आदर्शों पर चलने का प्रयास करते हैं।" },
//     // { id: 2, img: img2, name: "", text: "धर्म की रक्षा और समाज की सेवा ही हमारा संकल्प है।" },
//     // { id: 3, img: img3, name: "", text: "संगठन की ताकत से ही समाज मजबूत बनता है।" },
   
   
//   ];

//   return (
//     <>
//     <style>
//         {
//             `
//             .img-wrapper {
//   height: 350px;   /* fixed height */
//   width: 100%;     /* card ke width ke hisaab se */
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   overflow: hidden; /* image bahar na nikle */
// }

// .img-wrapper img {
//   height: 100%;
//   width: 100%;
//   object-fit: cover;  /* crop karke fit karega */
//   border-radius: 10px; /* optional: thoda curve edges */
// }
// `
//         }
//     </style>
//     <div className="testimonial-slider">
//       <div id="carouselExampleControls" className="carousel carousel-dark">
//         <div className="container-fluid">
//           <div className="row">
//             {/* Left Side Title + Buttons */}
//             <div className="col-md-4">
//               <div className="testimonial-title">
//                 <i className="bi bi-quote display-1"></i>
//                 <h2 className="fw-bold display-6">परशुराम सेना के विचार</h2>
//                 <p className="lead">
//                   "धर्म की रक्षा और समाज की सेवा ही हमारा संकल्प है।"
//                 </p>
//               </div>
//               <button
//                 className="carousel-control-prev"
//                 type="button"
//                 data-bs-target="#carouselExampleControls"
//                 data-bs-slide="prev"
//               >
//                 <span
//                   className="carousel-control-prev-icon"
//                   aria-hidden="true"
//                 ></span>
//                 <span className="visually-hidden">पिछला</span>
//               </button>
//               <button
//                 className="carousel-control-next"
//                 type="button"
//                 data-bs-target="#carouselExampleControls"
//                 data-bs-slide="next"
//               >
//                 <span
//                   className="carousel-control-next-icon"
//                   aria-hidden="true"
//                 ></span>
//                 <span className="visually-hidden">अगला</span>
//               </button>
//             </div>

//             {/* Right Side Carousel */}
//             <div className="col-md-8">
//               <div className="carousel-inner">
//                 {testimonials.map((t, idx) => (
//                   <div
//                     key={t.id}
//                     className={`carousel-item ${idx === 0 ? "active" : ""}`}
//                   >
//                     <div className="card">
//                       <div className="img-wrapper">
//                         <img
//                           src={t.img}
//                           className="d-block w-100"

//                           alt={t.name}
//                         />
//                       </div>
//                       <div className="card-body">
//                         <h5 className="card-title">{t.name}</h5>
//                         <p className="card-text">{t.text}</p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Inline CSS */}
//       <style>{`
//         .testimonial-slider { 
//           background-color: #ff8800;
//           padding: 2em 2em 3em;
//           font-family: "Noto Sans Devanagari", sans-serif;
//         }
//         .testimonial-title {
//           color: #fff;
//         }
//         .testimonial-title p {
//           font-size: 1.1rem;
//           margin-top: 0.5em;
//           color: #fff3cd;
//         }
//         .card {
//           margin: 0 0.5em;
//           box-shadow: 2px 6px 8px 0 rgba(22, 22, 26, 0.18);
//           border: none;
//         }
//         .card-body {
//           text-align: center;
//         }
//         .carousel-control-prev,
//         .carousel-control-next {
//           background-color: #fff;
//           width: 3em;
//           height: 3em;
//           border-radius: 50%;
//           top: 60%;
//           transform: translateY(-50%);
//         }
//         @media (min-width: 576px) {
//           .carousel-item {
//             margin-right: 0;
//             flex: 0 0 50%;
//             display: block;
//           }
//           .carousel-inner {
//             display: flex;
//           }
//         }
//       `}</style>
//     </div></>
//   );
// };

// export default TestimonialSlider;

// import React from 'react';
// import { FaPlay, FaMusic, FaUsers, FaCalendarAlt } from 'react-icons/fa';

// const PrernastotrSection = () => {
//   return (
//     <section className="prernastotr-section">
//       <div className="container">
//         <h2 className="section-title">प्रेरणास्तोत्र</h2>
//         <p className="section-subtitle">परशुराम सेना का प्रेरणादायक </p>
        
//         <div className="band-section">
//           <div className="band-image-container">
//             <div className="band-image">
//               <img 
//                 src="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80" 
//                 alt="परशुराम सेना बैंड" 
//               />
//               <div className="image-overlay">
//                 <button className="play-button">
//                   <FaPlay />
//                 </button>
//               </div>
//             </div>
//           </div>
          
//           <div className="band-content">
//             <h3>परशुराम सेना </h3>
//             <p className="band-description">
//               परशुराम सेना बैंद देशभक्ति और सनातन संगीत को समर्पित एक समूह है जो राष्ट्रप्रेम और 
//               सांस्कृतिक मूल्यों को संगीत के माध्यम से जन-जन तक पहुँचाने का कार्य करता है। 
//               हमारा उद्देश्य युवाओं को संगीत के माध्यम से सनातन संस्कृति से जोड़ना है।
//             </p>
            
//             <div className="band-stats">
//               <div className="stat">
//                 <div className="stat-icon">
//                   <FaMusic />
//                 </div>
//                 <div className="stat-info">
//                   <h4>50+</h4>
//                   <p>देशभक्ति</p>
//                 </div>
//               </div>
              
//               <div className="stat">
//                 <div className="stat-icon">
//                   <FaUsers />
//                 </div>
//                 <div className="stat-info">
//                   <h4>12</h4>
//                   <p>सदस्य</p>
//                 </div>
//               </div>
              
//               <div className="stat">
//                 <div className="stat-icon">
//                   <FaCalendarAlt />
//                 </div>
//                 <div className="stat-info">
//                   <h4>5+</h4>
//                   <p>वर्षों का अनुभव</p>
//                 </div>
//               </div>
//             </div>
            
//             <div className="band-quote">
//               <blockquote>
//                 "संगीत के माध्यम से हम देशभक्ति और सनातन मूल्यों का संदेश फैलाते हैं। 
//                 यह हमारा धर्म है, यह हमारा कर्तव्य है।"
//               </blockquote>
//               <p className="quote-author">- परशुराम सेना </p>
//             </div>
//           </div>
//         </div>
//       </div>
      
//       <style jsx>{`
//         .prernastotr-section {
//           padding: 80px 0;
//           background: linear-gradient(to bottom, #f8f0e5, #e8d9c3);
//         }
        
//         .container {
//           max-width: 1200px;
//           margin: 0 auto;
//           padding: 0 20px;
//         }
        
//         .section-title {
//           text-align: center;
//           font-family: 'Playfair Display', serif;
//           font-size: 2.8rem;
//           color: #8B0000;
//           margin-bottom: 15px;
//           position: relative;
//         }
        
//         .section-title:after {
//           content: '';
//           position: absolute;
//           bottom: -15px;
//           left: 50%;
//           transform: translateX(-50%);
//           width: 80px;
//           height: 4px;
//           background: #FFD700;
//           border-radius: 2px;
//         }
        
//         .section-subtitle {
//           text-align: center;
//           font-size: 1.2rem;
//           color: #555;
//           margin-top: 30px;
//           margin-bottom: 50px;
//         }
        
//         .band-section {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 40px;
//           align-items: center;
//         }
        
//         .band-image-container {
//           position: relative;
//         }
        
//         .band-image {
//           position: relative;
//           border-radius: 15px;
//           overflow: hidden;
//           box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
//         }
        
//         .band-image img {
//           width: 100%;
//           height: auto;
//           display: block;
//           transition: transform 0.3s ease;
//         }
        
//         .band-image:hover img {
//           transform: scale(1.05);
//         }
        
//         .image-overlay {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: rgba(0, 0, 0, 0.4);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           opacity: 0;
//           transition: opacity 0.3s ease;
//         }
        
//         .band-image:hover .image-overlay {
//           opacity: 1;
//         }
        
//         .play-button {
//           background: #FFD700;
//           color: #8B0000;
//           border: none;
//           width: 70px;
//           height: 70px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 1.5rem;
//           cursor: pointer;
//           transition: transform 0.3s ease;
//         }
        
//         .play-button:hover {
//           transform: scale(1.1);
//         }
        
//         .band-content h3 {
//           font-size: 2rem;
//           color: #8B0000;
//           margin-bottom: 20px;
//           font-family: 'Playfair Display', serif;
//         }
        
//         .band-description {
//           font-size: 1.1rem;
//           line-height: 1.7;
//           color: #444;
//           margin-bottom: 30px;
//         }
        
//         .band-stats {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 20px;
//           margin-bottom: 30px;
//         }
        
//         .stat {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           background: rgba(139, 0, 0, 0.05);
//           padding: 15px;
//           border-radius: 10px;
//           border-left: 4px solid #FFD700;
//         }
        
//         .stat-icon {
//           background: #8B0000;
//           color: #FFD700;
//           width: 40px;
//           height: 40px;
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 1.2rem;
//         }
        
//         .stat-info h4 {
//           font-size: 1.5rem;
//           color: #8B0000;
//           margin: 0;
//         }
        
//         .stat-info p {
//           color: #666;
//           margin: 5px 0 0 0;
//           font-size: 0.9rem;
//         }
        
//         .band-quote {
//           background: linear-gradient(135deg, #8B0000, #640D14);
//           color: white;
//           padding: 25px;
//           border-radius: 10px;
//           position: relative;
//         }
        
//         .band-quote:before {
//           content: '"';
//           position: absolute;
//           top: 10px;
//           left: 20px;
//           font-size: 4rem;
//           color: rgba(255, 215, 0, 0.2);
//           font-family: 'Playfair Display', serif;
//         }
        
//         .band-quote blockquote {
//           margin: 0;
//           font-size: 1.2rem;
//           line-height: 1.6;
//           font-style: italic;
//           position: relative;
//           z-index: 1;
//         }
        
//         .quote-author {
//           text-align: right;
//           margin: 15px 0 0 0;
//           color: #FFD700;
//           font-weight: 600;
//         }
        
//         /* Responsive Design */
//         @media (max-width: 992px) {
//           .band-section {
//             grid-template-columns: 1fr;
//             gap: 30px;
//           }
          
//           .band-stats {
//             grid-template-columns: 1fr;
//           }
//         }
        
//         @media (max-width: 768px) {
//           .section-title {
//             font-size: 2.2rem;
//           }
          
//           .band-content h3 {
//             font-size: 1.8rem;
//           }
//         }
        
//         @media (max-width: 576px) {
//           .prernastotr-section {
//             padding: 60px 0;
//           }
          
//           .section-title {
//             font-size: 1.8rem;
//           }
          
//           .band-stats {
//             grid-template-columns: 1fr;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default PrernastotrSection;


import React from 'react';
import { FaPlay, FaUsers, FaCalendarAlt, FaHandshake, FaMapMarkerAlt } from 'react-icons/fa';
import img4 from '../assets/img4.jpeg';
const TestimonialSlider = () => {
  return (
    <section className="prernastotr-section">
      <div className="container">
        <h2 className="section-title">प्रेरणास्तोत्र</h2>
        <p className="section-subtitle">परशुराम सेना समुदाय की प्रेरणादायक </p>
        
        <div className="community-section">
          <div className="community-image-container">
            <div className="community-image">
              <img 
                src={img4} 
                alt="परशुराम सेना समुदाय" 
              />
             
            </div>
          </div>
          
          <div className="community-content">
            <h3>परशुराम सेना समुदाय</h3>
            <p className="community-description">
              परशुराम सेना एक सामाजिक और सांस्कृतिक संगठन है जो राष्ट्रप्रेम, सनातन मूल्यों और 
              सामाजिक सद्भाव को बढ़ावा देने के लिए समर्पित है। हमारा उद्देश्य युवाओं को 
              सकारात्मक दिशा में ले जाना और समाज के उत्थान के लिए कार्य करना है।
            </p>
            
            <div className="community-stats">
              <div className="stat">
                <div className="stat-icon">
                  <FaUsers />
                </div>
                <div className="stat-info">
                  <h4>500+</h4>
                  <p>सक्रिय सदस्य</p>
                </div>
              </div>
              
              <div className="stat">
                <div className="stat-icon">
                  <FaCalendarAlt />
                </div>
                <div className="stat-info">
                  <h4>25+</h4>
                  <p>वार्षिक कार्यक्रम</p>
                </div>
              </div>
              
              <div className="stat">
                <div className="stat-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="stat-info">
                  <h4>10+</h4>
                  <p>शहरों में उपस्थिति</p>
                </div>
              </div>
            </div>
            
            <div className="community-activities">
              <h4>हमारी गतिविधियाँ</h4>
              <ul>
                <li>सनातन संस्कृति के प्रचार-प्रसार हेतु कार्यक्रम</li>
                <li>देशभक्ति और सांस्कृतिक कार्यक्रम</li>
              </ul>
            </div>
            
            <div className="community-quote">
              <blockquote>
                "हमारा संकल्प - राष्ट्र निर्माण, समाज उत्थान और सनातन संस्कृति का संरक्षण। 
                यही हमारा धर्म है, यही हमारा कर्तव्य है।"
              </blockquote>
              <p className="quote-author">- परशुराम सेना समुदाय</p>
            </div>
            
          
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .prernastotr-section {
          padding: 80px 0;
          background: linear-gradient(to bottom, #f8f0e5, #e8d9c3);
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }
        
        .section-title {
          text-align: center;
          font-family: 'Playfair Display', serif;
          font-size: 2.8rem;
          color: #8B0000;
          margin-bottom: 15px;
          position: relative;
        }
        
        .section-title:after {
          content: '';
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          // background: #FFD700;
          border-radius: 2px;
        }
        
        .section-subtitle {
          text-align: center;
          font-size: 1.2rem;
          color: #555;
          margin-top: 30px;
          margin-bottom: 50px;
        }
        
        .community-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: start;
        }
        
        .community-image-container {
          position: relative;
        }
        
        .community-image {
          position: relative;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
          height: 600px; /* Increased height as requested */
        }
        
        .community-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        
        .community-image:hover img {
          transform: scale(1.05);
        }
        
        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .community-image:hover .image-overlay {
          opacity: 1;
        }
        
        .play-button {
          background: #FFD700;
          color: #8B0000;
          border: none;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        
        .play-button:hover {
          transform: scale(1.1);
        }
        
        .community-content h3 {
          font-size: 2rem;
          color: #8B0000;
          margin-bottom: 20px;
          font-family: 'Playfair Display', serif;
        }
        
        .community-description {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #444;
          margin-bottom: 30px;
        }
        
        .community-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          margin-bottom: 30px;
        }
        
        .stat {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(139, 0, 0, 0.05);
          padding: 15px;
          border-radius: 10px;
          border-left: 4px solid #FFD700;
        }
        
        .stat-icon {
          background: #8B0000;
          color: #FFD700;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }
        
        .stat-info h4 {
          font-size: 1.5rem;
          color: #8B0000;
          margin: 0;
        }
        
        .stat-info p {
          color: #666;
          margin: 5px 0 0 0;
          font-size: 0.9rem;
        }
        
        .community-activities {
          margin-bottom: 25px;
        }
        
        .community-activities h4 {
          font-size: 1.3rem;
          color: #8B0000;
          margin-bottom: 15px;
        }
        
        .community-activities ul {
          list-style-type: none;
          padding: 0;
        }
        
        .community-activities li {
          padding: 8px 0;
          padding-left: 25px;
          position: relative;
          color: #444;
        }
        
        .community-activities li:before {
          content: "•";
          color: #FFD700;
          font-size: 1.5rem;
          position: absolute;
          left: 0;
          top: 2px;
        }
        
        .community-quote {
          background: linear-gradient(135deg, #8B0000, #640D14);
          color: white;
          padding: 25px;
          border-radius: 10px;
          position: relative;
          margin-bottom: 25px;
        }
        
        .community-quote:before {
          content: '"';
          position: absolute;
          top: 10px;
          left: 20px;
          font-size: 4rem;
          color: rgba(255, 215, 0, 0.2);
          font-family: 'Playfair Display', serif;
        }
        
        .community-quote blockquote {
          margin: 0;
          font-size: 1.2rem;
          line-height: 1.6;
          font-style: italic;
          position: relative;
          z-index: 1;
        }
        
        .quote-author {
          text-align: right;
          margin: 15px 0 0 0;
          color: #FFD700;
          font-weight: 600;
        }
        
        .join-button {
          background: #8B0000;
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0 auto;
        }
        
        .join-button:hover {
          background: #9D2235;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        
        /* Responsive Design */
        @media (max-width: 992px) {
          .community-section {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .community-stats {
            grid-template-columns: 1fr;
          }
          
          .community-image {
            height: 500px;
          }
        }
        
        @media (max-width: 768px) {
          .section-title {
            font-size: 2.2rem;
          }
          
          .community-content h3 {
            font-size: 1.8rem;
          }
          
          .community-image {
            height: 400px;
          }
        }
        
        @media (max-width: 576px) {
          .prernastotr-section {
            padding: 60px 0;
          }
          
          .section-title {
            font-size: 1.8rem;
          }
          
          .community-stats {
            grid-template-columns: 1fr;
          }
          
          .community-image {
            height: 350px;
          }
        }
      `}</style>
    </section>
  );
};

export default TestimonialSlider;
