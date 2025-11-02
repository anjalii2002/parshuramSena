import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import imgp1 from '../assets/imgp1.jpeg';
import imgp2 from '../assets/imgp2.jpeg';
import imgp3 from '../assets/imgp3.jpeg';
import imgp4 from '../assets/imgp4.jpeg';
import imgp5 from '../assets/imgp5.jpeg';
import imgp6 from '../assets/imgp6.jpeg';
import imgp7 from '../assets/imgp7.jpeg';
import imgp8 from '../assets/imgp8.jpeg';
import imgp9 from '../assets/imgp9.jpeg';
import imgp10 from '../assets/imgp10.jpeg';
import imgp11 from '../assets/imgp11.jpeg';
import imgp12 from '../assets/imgp12.jpeg';
import imgp13 from '../assets/imgp13.jpeg';
import imgp14 from '../assets/imgp14.jpeg';
import imgp15 from '../assets/imgp15.jpeg';
import imgp16 from '../assets/imgp16.jpeg';
import imgp17 from '../assets/imgp17.jpeg';
import imgp19 from '../assets/imgp19.jpeg';
import imgp20 from '../assets/imgp20.jpeg';
import imgp18 from '../assets/imgp18.jpeg';
import img21 from '../assets/img21.jpeg';
import img22 from '../assets/img22.jpeg';
import img23 from '../assets/img23.jpeg';
import img24 from '../assets/img24.jpeg';
import img25 from '../assets/img25.jpeg';
import img26 from '../assets/img26.jpeg';
import img27 from '../assets/img27.jpeg';
import img28 from '../assets/img28.jpeg';
import img29 from '../assets/img29.jpeg';
import img30 from '../assets/img30.jpeg';
import img31 from '../assets/img31.jpeg';
import img32 from '../assets/img32.jpeg';
import img33 from '../assets/img33.jpeg';
import img34 from '../assets/img34.jpeg';
import img35 from '../assets/img35.jpeg';
import img36 from '../assets/img36.jpeg';











const EventGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Sample events data with imported images
  const events = [
    {
      id: 1,
      // title: "परशुराम जयंती उत्सव 2024",
      date: "10 मई 2024",
      images: [imgp1, imgp2, imgp3, imgp4,imgp15,imgp16,imgp17,imgp18,img21,img22,img23,img24,img25]
    },
    {
      id: 2,
      // title: "सामुदायिक सेवा कार्यक्रम",
      date: "15 जून 2024",
      images: [imgp5,imgp9, imgp10, imgp11,imgp12,imgp6, imgp7, imgp8,imgp13,imgp14,imgp19,imgp20,img26,img27,img28,img29,img30,img31,img32,img33,img34,img35,img36]
    },
  
  ];

  const openLightbox = (eventId, imageIndex) => {
    setSelectedImage({ eventId, imageIndex });
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction) => {
    if (!selectedImage) return;

    const event = events.find(e => e.id === selectedImage.eventId);
    if (!event) return;

    const totalImages = event.images.length;
    let newIndex = selectedImage.imageIndex;

    if (direction === 'prev') {
      newIndex = selectedImage.imageIndex === 0 ? totalImages - 1 : selectedImage.imageIndex - 1;
    } else {
      newIndex = selectedImage.imageIndex === totalImages - 1 ? 0 : selectedImage.imageIndex + 1;
    }

    setSelectedImage({ eventId: selectedImage.eventId, imageIndex: newIndex });
  };

  const currentEvent = selectedImage ? events.find(e => e.id === selectedImage.eventId) : null;
  const currentImage = currentEvent ? currentEvent.images[selectedImage.imageIndex] : null;

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap');

          .event-gallery {
            max-width: 1400px;
            margin: 90px auto;
            padding: 40px 20px;
            font-family: 'Noto Sans Devanagari', sans-serif;
          }

          /* Header Styling */
          .gallery-header {
            text-align: center;
            margin-bottom: 60px;
            color: red;
          }

          .gallery-header h1 {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          }

          .gallery-header p {
            font-size: 1.2rem;
            opacity: 0.95;
            font-weight: 300;
          }

          /* Events Container */
          .events-container {
            display: flex;
            flex-direction: column;
            gap: 60px;
          }

          /* Event Section */
          .event-section {
            background: white;
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            transition: transform 0.3s ease;
          }

          .event-section:hover {
            transform: translateY(-5px);
          }

          .event-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #667eea;
            flex-wrap: wrap;
            gap: 15px;
          }

          .event-header h2 {
            font-size: 2rem;
            color: #333;
            font-weight: 600;
          }

          .event-date {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 8px 20px;
            border-radius: 25px;
            font-size: 0.95rem;
            font-weight: 500;
          }

          /* Gallery Grid - Masonry Layout */
          .gallery-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 3fr));
            gap: 10px;
            grid-auto-flow: dense;
          }

          .gallery-item {
            position: relative;
            overflow: hidden;
            border-radius: 12px;
            cursor: pointer;
            background: #f0f0f0;
            height: 300px;
          }

          .gallery-item:nth-child(3n + 1) {
            grid-row: span 1;
            height: 350px;
          }

          .gallery-item:nth-child(5n + 2) {
            grid-column: span 1;
            height: 400px;
          }

          .gallery-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.4s ease;
          }

          .gallery-item:hover img {
            transform: scale(1.1);
          }

          .gallery-overlay {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .gallery-item:hover .gallery-overlay {
            opacity: 1;
          }

          .gallery-overlay span {
            color: white;
            font-size: 1.2rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 2px;
          }

          /* Lightbox */
          // .lightbox {
          //   position: fixed;
          //   top: 0;
          //   left: 0;
          //   right: 0;
          //   bottom: 0;
          //   background: rgba(0, 0, 0, 0.95);
          //   display: flex;
          //   align-items: center;
          //   justify-content: center;
          //   z-index: 1000;
          //   animation: fadeIn 0.3s ease;
          // }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          .lightbox-close {
            position: absolute;
            top: 30px;
            right: 30px;
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid white;
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 1002;
          }

          .lightbox-close:hover {
            background: white;
            color: #333;
            transform: rotate(90deg);
          }

          .lightbox-content {
            max-width: 90%;
            max-height: 90%;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
          }

          .lightbox-content img {
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 8px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          }

          .lightbox-info {
            text-align: center;
            color: white;
            font-family: 'Noto Sans Devanagari', sans-serif;
          }

          .lightbox-info h3 {
            font-size: 1.5rem;
            margin-bottom: 8px;
          }

          .lightbox-info p {
            font-size: 1rem;
            opacity: 0.8;
          }

          .lightbox-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid white;
            color: white;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 1001;
          }

          .lightbox-nav:hover {
            background: white;
            color: #333;
            transform: translateY(-50%) scale(1.1);
          }

          .lightbox-prev {
            left: 30px;
          }

          .lightbox-next {
            right: 30px;
          }

          /* Responsive Design */
          @media (max-width: 1024px) {
            .gallery-header h1 {
              font-size: 2.5rem;
            }

            .event-section {
              padding: 30px;
            }

            .gallery-grid {
              grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
              gap: 15px;
            }

            .gallery-item,
            .gallery-item:nth-child(3n + 1),
            .gallery-item:nth-child(5n + 2) {
              height: 280px;
            }
          }

          @media (max-width: 768px) {
            .event-gallery {
              padding: 30px 15px;
            }

            .gallery-header h1 {
              font-size: 2rem;
            }

            .gallery-header p {
              font-size: 1rem;
            }

            .event-section {
              padding: 25px;
              border-radius: 15px;
            }

            .event-header {
              flex-direction: column;
              align-items: flex-start;
              gap: 10px;
            }

            .event-header h2 {
              font-size: 1.5rem;
            }

            .gallery-grid {
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 12px;
            }

            .gallery-item,
            .gallery-item:nth-child(3n + 1),
            .gallery-item:nth-child(5n + 2) {
              height: 250px;
              grid-column: span 1;
              grid-row: span 1;
            }

            .lightbox-close {
              top: 15px;
              right: 15px;
              width: 45px;
              height: 45px;
            }

            .lightbox-nav {
              width: 50px;
              height: 50px;
            }

            .lightbox-prev {
              left: 15px;
            }

            .lightbox-next {
              right: 15px;
            }

            .lightbox-content img {
              max-height: 70vh;
            }
          }

          @media (max-width: 480px) {
            .event-gallery {
              padding: 20px 10px;
            }

            .gallery-header h1 {
              font-size: 1.75rem;
            }

            .event-section {
              padding: 20px;
            }

            .event-header h2 {
              font-size: 1.3rem;
            }

            .gallery-grid {
              grid-template-columns: 1fr;
              gap: 10px;
            }

            .gallery-item,
            .gallery-item:nth-child(3n + 1),
            .gallery-item:nth-child(5n + 2) {
              height: 300px;
            }

            .lightbox-nav {
              width: 45px;
              height: 45px;
            }

            .lightbox-info h3 {
              font-size: 1.2rem;
            }

            .lightbox-info p {
              font-size: 0.9rem;
            }
          }
        `}
      </style>
      <div className="event-gallery">
        <header className="gallery-header">
          <h1>परशुराम सेना कार्यक्रम</h1>
        </header>

        <div className="events-container">
          {events.map((event) => (
            <section key={event.id} className="event-section">
              <div className="event-header">
                <h2>{event.title}</h2>
                <span className="event-date">{event.date}</span>
              </div>

              <div className="gallery-grid">
                {event.images.map((image, index) => (
                  <div
                    key={index}
                    className="gallery-item"
                    onClick={() => openLightbox(event.id, index)}
                  >
                    <img src={image} alt={`${event.title} - फोटो ${index + 1}`} />
                    <div className="gallery-overlay">
                      <span>देखें</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {selectedImage && currentImage && (
          <div className="lightbox" onClick={closeLightbox}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <X size={32} />
            </button>

            <button
              className="lightbox-nav lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('prev');
              }}
            >
              <ChevronLeft size={40} />
            </button>

            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img src={currentImage} alt="पूर्ण आकार" />
              <div className="lightbox-info">
                <h3>{currentEvent?.title}</h3>
                <p>फोटो {selectedImage.imageIndex + 1} का {currentEvent?.images.length}</p>
              </div>
            </div>

            <button
              className="lightbox-nav lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('next');
              }}
            >
              <ChevronRight size={40} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default EventGallery;