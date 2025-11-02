// import React from 'react';
// import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

// const Footer = ({ language }) => {
//   const content = {
//     hindi: {
//       title: 'परशुराम सेना',
//       description: 'धर्म, संस्कृति और समाज की सेवा में समर्पित',
//       contact: 'संपर्क जानकारी',
//       quickLinks: 'त्वरित लिंक',
//       followUs: 'हमें फॉलो करें',
//       links: {
//         home: 'होम',
//         about: 'हमारे बारे में',
//         services: 'सेवाएं',
//         events: 'कार्यक्रम',
//         contact: 'संपर्क'
//       },
//       copyright: '© 2024 परशुराम सेना। सभी अधिकार सुरक्षित।'
//     },
//     english: {
//       title: 'Parshuram Sena',
//       description: 'Dedicated to serving religion, culture and society',
//       contact: 'Contact Information',
//       quickLinks: 'Quick Links',
//       followUs: 'Follow Us',
//       links: {
//         home: 'Home',
//         about: 'About Us',
//         services: 'Services',
//         events: 'Events',
//         contact: 'Contact'
//       },
//       copyright: '© 2024 Parshuram Sena. All rights reserved.'
//     }
//   };

//   return (
//     <footer className="footer">
//       <div className="container">
//         <div className="footer-content">
//           <div className="footer-section">
//             <h3>{content[language].title}</h3>
//             <p>{content[language].description}</p>
//             <div className="social-links">
//               <a href="#" className="social-link">
//                 <Facebook size={20} />
//               </a>
//               <a href="#" className="social-link">
//                 <Twitter size={20} />
//               </a>
//               <a href="#" className="social-link">
//                 <Instagram size={20} />
//               </a>
//             </div>
//           </div>

//           <div className="footer-section">
//             <h4>{content[language].quickLinks}</h4>
//             <ul className="footer-links">
//               <li><a href="#home">{content[language].links.home}</a></li>
//               <li><a href="#about">{content[language].links.about}</a></li>
//               <li><a href="#services">{content[language].links.services}</a></li>
//               <li><a href="#events">{content[language].links.events}</a></li>
//               <li><a href="#contact">{content[language].links.contact}</a></li>
//             </ul>
//           </div>

//           <div className="footer-section">
//             <h4>{content[language].contact}</h4>
//             <div className="contact-info">
//               <div className="contact-item">
//                 <Mail size={16} />
//                 <span>info@parshuramSena.org</span>
//               </div>
//               <div className="contact-item">
//                 <Phone size={16} />
//                 <span>+91 98765 43210</span>
//               </div>
//               <div className="contact-item">
//                 <MapPin size={16} />
//                 <span>Mumbai, Maharashtra</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="footer-bottom">
//           <p>{content[language].copyright}</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from 'react';

const Footer = () => {
  return (
    <>
    <style>
      {
        `
        /* Google Fonts Import */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap');

/* Footer Container */
.footer-container {
  background: linear-gradient(135deg, #2c1810 0%, #4a2c1a 50%, #2c1810 100%);
  color: #f5f5dc;
  font-family: 'Noto Sans Devanagari', Arial, sans-serif;
  position: relative;
  overflow: hidden;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Main Footer Section */
.footer-main {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
  padding: 60px 0 40px;
  border-bottom: 2px solid rgba(205, 133, 63, 0.3);
}

.footer-section h4 {
  color: #CD853F;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 20px;
  position: relative;
  padding-bottom: 10px;
}

.footer-section h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, #CD853F, #8B4513);
  border-radius: 1px;
}

/* Logo Section */
.footer-logo {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.logo-symbol {
  font-size: 3rem;
  background: linear-gradient(135deg, #CD853F, #8B4513);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(2px 2px 4px rgba(0,0,0,0.3));
}

.logo-text h3 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #CD853F;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.logo-text p {
  font-size: 1.1rem;
  color: #DEB887;
  margin: 5px 0 0 0;
  font-weight: 500;
}

.footer-description {
  color: #DEB887;
  line-height: 1.6;
  font-size: 1rem;
  margin-top: 15px;
}

/* Footer Links */
.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  padding: 8px 0;
  color: #DEB887;
  position: relative;
  padding-left: 20px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.footer-links li::before {
  content: '▶';
  position: absolute;
  left: 0;
  color: #CD853F;
  font-size: 0.8rem;
  transition: all 0.3s ease;
}

.footer-links li:hover {
  color: #CD853F;
  padding-left: 25px;
}

.footer-links li:hover::before {
  color: #8B4513;
  transform: translateX(3px);
}

/* Contact Info */
.contact-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #DEB887;
  transition: color 0.3s ease;
}

.contact-item:hover {
  color: #CD853F;
}

.contact-icon {
  font-size: 1.2rem;
  width: 25px;
  text-align: center;
}

/* Social Links */
.social-links {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
  flex-wrap: wrap;
}

.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: rgba(205, 133, 63, 0.2);
  border: 2px solid rgba(205, 133, 63, 0.3);
  border-radius: 50%;
  color: #CD853F;
  text-decoration: none;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.social-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(205, 133, 63, 0.4), transparent);
  transition: left 0.5s ease;
}

.social-link:hover {
  background: rgba(205, 133, 63, 0.3);
  border-color: #CD853F;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(205, 133, 63, 0.3);
}

.social-link:hover::before {
  left: 100%;
}

/* Newsletter */
.newsletter p {
  color: #DEB887;
  margin-bottom: 15px;
  font-weight: 500;
}

.newsletter-form {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.newsletter-form input {
  flex: 1;
  min-width: 200px;
  padding: 12px 15px;
  border: 2px solid rgba(205, 133, 63, 0.3);
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.1);
  color: #f5f5dc;
  font-family: 'Noto Sans Devanagari', Arial, sans-serif;
  font-size: 0.95rem;
  transition: all 0.3s ease;
}

.newsletter-form input::placeholder {
  color: rgba(245, 245, 220, 0.7);
}

.newsletter-form input:focus {
  outline: none;
  border-color: #CD853F;
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 10px rgba(205, 133, 63, 0.3);
}

.newsletter-form button {
  padding: 12px 25px;
  background: linear-gradient(135deg, #CD853F, #8B4513);
  color: white;
  border: none;
  border-radius: 25px;
  font-family: 'Noto Sans Devanagari', Arial, sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.newsletter-form button:hover {
  background: linear-gradient(135deg, #8B4513, #CD853F);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(139, 69, 19, 0.4);
}

/* Quick Links Section */
.footer-quick-links {
  padding: 30px 0;
  border-bottom: 1px solid rgba(205, 133, 63, 0.2);
}

.quick-links-section h5 {
  color: #CD853F;
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
}

.quick-links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  text-align: center;
}

.quick-links-grid a {
  color: #DEB887;
  text-decoration: none;
  padding: 8px 15px;
  border-radius: 20px;
  background: rgba(205, 133, 63, 0.1);
  transition: all 0.3s ease;
  font-size: 0.95rem;
}

.quick-links-grid a:hover {
  color: #CD853F;
  background: rgba(205, 133, 63, 0.2);
  transform: translateY(-2px);
}

/* Bottom Footer */
.footer-bottom {
  padding: 25px 0;
}

.footer-bottom-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  text-align: center;
  align-items: center;
}

.copyright p {
  color: #DEB887;
  font-size: 0.95rem;
  margin: 0;
}

.motto-text {
  color: #CD853F;
  font-weight: 600;
  font-style: italic;
  margin: 0;
  font-size: 1rem;
}

.developed-by p {
  color: #DEB887;
  font-size: 0.9rem;
  margin: 0;
}

/* Decorative Elements */
.footer-decoration {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #8B4513 0%, #CD853F 50%, #8B4513 100%);
}

.decoration-pattern {
  position: absolute;
  top: -2px;
  left: 0;
  width: 100%;
  height: 2px;
  background: repeating-linear-gradient(
    90deg,
    #CD853F 0px,
    #CD853F 10px,
    transparent 10px,
    transparent 20px
  );
  opacity: 0.6;
}

/* Responsive Design */
@media (max-width: 768px) {
  .footer-main {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 40px 0 30px;
  }
  
  .footer-logo {
    justify-content: center;
    text-align: center;
  }
  
  .logo-text h3 {
    font-size: 1.6rem;
  }
  
  .social-links {
    justify-content: center;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
  
  .newsletter-form input {
    min-width: auto;
  }
  
  .quick-links-grid {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 10px;
  }
  
  .footer-bottom-content {
    grid-template-columns: 1fr;
    gap: 15px;
  }
}

@media (max-width: 480px) {
  .footer-content {
    padding: 0 15px;
  }
  
  .footer-main {
    padding: 30px 0 20px;
  }
  
  .logo-symbol {
    font-size: 2.5rem;
  }
  
  .logo-text h3 {
    font-size: 1.4rem;
  }
  
  .footer-section h4 {
    font-size: 1.1rem;
  }
  
  .social-link {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
}

/* Animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.footer-section {
  animation: fadeInUp 0.6s ease forwards;
}

.footer-section:nth-child(2) {
  animation-delay: 0.1s;
}

.footer-section:nth-child(3) {
  animation-delay: 0.2s;
}

.footer-section:nth-child(4) {
  animation-delay: 0.3s;
}

/* Print Styles */
@media print {
  .footer-container {
    background: white;
    color: black;
  }
  
  .social-links,
  .newsletter {
    display: none;
  }
}`
      }
    </style>
    <footer className="footer-container">
      <div className="footer-content">
        {/* Main Footer Section */}
        <div className="footer-main">
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-symbol">🏹</div>
              <div className="logo-text">
                <h3>परशुराम सेना</h3>
                <p>मध्य प्रदेश</p>
              </div>
            </div>
            <p className="footer-description">
              भगवान परशुराम के आदर्शों पर आधारित सेवा, संस्कार और समाज कल्याण के लिए समर्पित संगठन
            </p>
          </div>

         

        

          
        </div>

        {/* Quick Links */}
        <div className="footer-quick-links">
          <div className="quick-links-section">
            <h5>महत्वपूर्ण लिंक</h5>
            <div className="quick-links-grid">
              <a href="#objectives">हमारे उद्देश्य</a>
              <a href="#about">हमारे बारे में</a>
              <a href="#events">कार्यक्रम</a>
              <a href="#gallery">गैलरी</a>
              <a href="#donations">दान</a>
              <a href="#membership">सदस्यता</a>
              <a href="#contact">संपर्क</a>
              <a href="#privacy">गोपनीयता नीति</a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 परशुराम सेना मध्य प्रदेश। सभी अधिकार सुरक्षित।</p>
            </div>
            <div className="footer-motto">
              <p className="motto-text">
                "धर्मो रक्षति रक्षितः" - धर्म की रक्षा करने वाले की धर्म रक्षा करता है
              </p>
            </div>
            <div className="developed-by">
              <p>❤️ से विकसित | भारत में निर्मित 🇮🇳</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="footer-decoration">
        <div className="decoration-pattern"></div>
      </div>
    </footer></>
  );
};

export default Footer;