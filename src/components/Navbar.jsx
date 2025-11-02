

// import React, { useState, useEffect } from "react";
// import { Menu, X, Globe } from "lucide-react";
// import sena from "../assets/parshuram.jpg";

// import { Link } from "react-router-dom";   // import Link

// const Navbar = ({ language, setLanguage }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const content = {
//     hindi: {
//       home: "होम",
//       about: "हमारे बारे में",
//       members: "सदस्य",
//       events: "कार्यक्रम",
//       signin: "साइन इन",
//       join: "जुड़ें अभी",
//     },
//     english: {
//       home: "Home",
//       about: "About",
//       members: "Members",
//       events: "Events",
//       signin: "Signin",
//       join: "Join Now",
//     },
//   };

//   const toggleLanguage = () => {
//     setLanguage(language === "hindi" ? "english" : "hindi");
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 40);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//     <style>
//         {
//             `
//             /* Base navbar with glass effect */
// .navbar {
//   width: 100%;
//   position: fixed;
//   top: 0;
//   z-index: 1000;
//   padding: 12px 0;
//   transition: 0.4s ease-in-out;
//   background: rgba(255, 255, 255, 0.2);
//   backdrop-filter: blur(12px);
//   border-bottom: 1px solid rgba(255, 255, 255, 0.2);
// }
// .navbar.scrolled {
//   background: rgba(255, 255, 255, 0.95);
//   box-shadow: 0 4px 20px rgba(0,0,0,0.08);
// }

// /* Container */
// .nav-container {
//   max-width: 1250px;
//   margin: auto;
//   padding: 0 32px;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// }

// /* Logo */
// .nav-logo {
//   display: flex;
//   align-items: center;
//   gap: 14px;
// }
// .nav-logo img {
//   width: 52px;
//   height: 52px;
//   border-radius: 50%;
//   border: 2px solid #e63946;
// }
// .nav-logo span {
//   font-weight: 700;
//   font-size: 15px;
//   color: #111;
//   line-height: 1.3;
// }

// /* Links */
// .nav-links {
//   display: flex;
//   align-items: center;
//   gap: 32px;
// }
// .nav-links a {
//   text-decoration: none;
//   color: #222;
//   font-size: 15px;
//   font-weight: 500;
//   position: relative;
//   transition: 0.3s;
// }
// .nav-links a::after {
//   content: "";
//   position: absolute;
//   bottom: -6px;
//   left: 50%;
//   transform: translateX(-50%);
//   width: 0;
//   height: 2px;
//   background: #e63946;
//   transition: width 0.3s ease;
// }
// .nav-links a:hover::after {
//   width: 100%;
// }
// .nav-links a:hover {
//   color: #e63946;
// }

// /* Join Now button */
// .join-btn {
//   background: linear-gradient(135deg, #f97316, #dc2626);
//   color: white;
//   border: none;
//   padding: 10px 22px;
//   border-radius: 25px;
//   font-size: 14px;
//   font-weight: 600;
//   cursor: pointer;
//   transition: 0.3s;
// }
// .join-btn:hover {
//   transform: translateY(-2px);
//   box-shadow: 0px 6px 18px rgba(220,38,38,0.4);
// }

// /* Controls */
// .nav-controls {
//   display: flex;
//   align-items: center;
//   gap: 20px;
// }
// .lang-btn {
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   border: 1px solid #ccc;
//   padding: 6px 12px;
//   border-radius: 20px;
//   background: white;
//   cursor: pointer;
//   font-size: 14px;
//   font-weight: 600;
//   color: #333;
//   transition: 0.3s;
// }
// .lang-btn:hover {
//   border-color: #e63946;
//   color: #e63946;
// }
// .hamburger {
//   display: none;
//   cursor: pointer;
// }

// /* Mobile menu */
// @media (max-width: 900px) {
//   .nav-links {
//     position: absolute;
//     top: 72px;
//     right: 0;
//     background: rgba(255,255,255,0.95);
//     backdrop-filter: blur(12px);
//     flex-direction: column;
//     align-items: flex-start;
//     gap: 20px;
//     padding: 25px;
//     width: 240px;
//     box-shadow: 0 4px 20px rgba(0,0,0,0.15);
//     transform: translateX(100%);
//     transition: transform 0.3s ease-in-out;
//   }
//   .nav-links.active {
//     transform: translateX(0);
//   }
//   .hamburger {
//     display: block;
//   }
// }
// `
//         }
//     </style>
//     <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
//       <div className="nav-container">
        
//         {/* Logo */}
//         <div className="nav-logo">
//           <img src={sena} alt="Logo" />
//           <span>
//             परशुराम सेना मध्य प्रदेश <br /> ब्राह्मण समाज
//           </span>
//         </div>

//         {/* Links */}
//         <div className={`nav-links ${isMenuOpen ? "active" : ""}`}>
                     
//                       <a href="/">{content[language].home}</a>

//           <a href="#about">{content[language].about}</a>
//           <a href="#members">{content[language].members}</a>
//           <a href="#events">{content[language].events}</a>
//           <a href="signin">{content[language].signin}</a>
//   <Link to="/signup">
//     <button className="join-btn">{content[language].join}</button>
//   </Link>        </div>

//         {/* Controls */}
//         <div className="nav-controls">
//           <button className="lang-btn" onClick={toggleLanguage}>
//             <Globe size={18} />
//             <span>{language === "hindi" ? "EN" : "हि"}</span>
//           </button>
//           <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//             {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
//           </div>
//         </div>
//       </div>
//     </nav></>
//   );
// };

// export default Navbar;


// import React, { useState, useEffect } from "react";
// import { Menu, X, Globe } from "lucide-react";
// import { Link } from "react-router-dom";
// import sena from "../assets/parshuram.jpg";

// const Navbar = ({ language, setLanguage }) => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const content = {
//     hindi: {
//       home: "होम",
//       about: "हमारे बारे में",
//       members: "सदस्य",
//       events: "कार्यक्रम",
//       signin: "साइन इन",
//       join: "जुड़ें अभी",
//     },
//     english: {
//       home: "Home",
//       about: "About",
//       members: "Members",
//       events: "Events",
//       signin: "Sign In",
//       join: "Join Now",
//     },
//   };

//   const toggleLanguage = () => {
//     setLanguage(language === "hindi" ? "english" : "hindi");
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 20);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navbarStyles = {
//     navbar: {
//       position: 'fixed',
//       top: 0,
//       left: 0,
//       right: 0,
//       zIndex: 1000,
//       padding: scrolled ? '8px 0' : '16px 0',
//       background: scrolled 
//         ? 'rgba(255, 255, 255, 0.98)' 
//         : 'rgba(255, 255, 255, 0.85)',
//       backdropFilter: 'blur(20px)',
//       borderBottom: scrolled 
//         ? '1px solid rgba(0, 0, 0, 0.08)' 
//         : '1px solid rgba(255, 255, 255, 0.2)',
//       boxShadow: scrolled 
//         ? '0 4px 32px rgba(0, 0, 0, 0.08)' 
//         : '0 2px 16px rgba(0, 0, 0, 0.04)',
//       transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
//     },
//     container: {
//       maxWidth: '1200px',
//       margin: '0 auto',
//       padding: '0 24px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//     },
//     logo: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '12px',
//       textDecoration: 'none',
//       transition: 'transform 0.3s ease',
//     },
//     logoImage: {
//       width: '48px',
//       height: '48px',
//       borderRadius: '50%',
//       border: '2px solid #dc2626',
//       objectFit: 'cover',
//       transition: 'transform 0.3s ease',
//     },
//     logoText: {
//       fontWeight: '700',
//       fontSize: '14px',
//       color: '#1f2937',
//       lineHeight: '1.3',
//       fontFamily: 'system-ui, -apple-system, sans-serif',
//     },
//     navLinks: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '32px',
//       listStyle: 'none',
//       margin: 0,
//       padding: 0,
//     },
//     navLink: {
//       textDecoration: 'none',
//       color: '#374151',
//       fontSize: '15px',
//       fontWeight: '500',
//       position: 'relative',
//       padding: '8px 0',
//       transition: 'color 0.3s ease',
//     },
//     controls: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '16px',
//     },
//     langButton: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '6px',
//       border: '1px solid #d1d5db',
//       padding: '8px 16px',
//       borderRadius: '24px',
//       background: 'white',
//       cursor: 'pointer',
//       fontSize: '14px',
//       fontWeight: '600',
//       color: '#374151',
//       transition: 'all 0.3s ease',
//       boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
//     },
//     joinButton: {
//       background: 'linear-gradient(135deg, #f97316, #dc2626)',
//       color: 'white',
//       border: 'none',
//       padding: '12px 24px',
//       borderRadius: '24px',
//       fontSize: '14px',
//       fontWeight: '600',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       boxShadow: '0 4px 16px rgba(220, 38, 38, 0.2)',
//     },
//     hamburger: {
//       display: 'none',
//       cursor: 'pointer',
//       padding: '8px',
//       color: '#374151',
//       transition: 'color 0.3s ease',
//     },
//     mobileMenu: {
//       position: 'absolute',
//       top: '100%',
//       right: 0,
//       width: '280px',
//       background: 'rgba(255, 255, 255, 0.98)',
//       backdropFilter: 'blur(20px)',
//       borderRadius: '0 0 16px 16px',
//       boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
//       padding: '24px',
//       transform: isMenuOpen ? 'translateX(0)' : 'translateX(100%)',
//       transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//       border: '1px solid rgba(0, 0, 0, 0.08)',
//       borderTop: 'none',
//     },
//     mobileLinks: {
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '20px',
//     },
//     mobileLink: {
//       textDecoration: 'none',
//       color: '#374151',
//       fontSize: '16px',
//       fontWeight: '500',
//       padding: '8px 0',
//       transition: 'color 0.3s ease',
//     },
//   };

//   // CSS for hover effects and responsive design
//   const dynamicStyles = `
//     .nav-logo:hover {
//       transform: scale(1.02);
//     }
//     .nav-logo:hover img {
//       transform: scale(1.05);
//     }
//     .nav-link:hover {
//       color: #dc2626 !important;
//     }
//     .nav-link::after {
//       content: '';
//       position: absolute;
//       bottom: -2px;
//       left: 50%;
//       transform: translateX(-50%);
//       width: 0;
//       height: 2px;
//       background: #dc2626;
//       transition: width 0.3s ease;
//     }
//     .nav-link:hover::after {
//       width: 100%;
//     }
//     .lang-btn:hover {
//       border-color: #dc2626 !important;
//       color: #dc2626 !important;
//       transform: translateY(-1px);
//     }
//     .join-btn:hover {
//       transform: translateY(-2px);
//       box-shadow: 0 6px 24px rgba(220, 38, 38, 0.3) !important;
//     }
//     .mobile-link:hover {
//       color: #dc2626 !important;
//     }
//     @media (max-width: 1024px) {
//       .nav-links {
//         display: none !important;
//       }
//       .hamburger {
//         display: block !important;
//       }
//     }
//   `;

//   return (
//     <>
//       <style>{dynamicStyles}</style>
//       <nav style={navbarStyles.navbar}>
//         <div style={navbarStyles.container}>
          
//           {/* Logo */}
//           <Link to="/" style={navbarStyles.logo} className="nav-logo">
//              <img src={sena}  alt="Logo" 
//               style={navbarStyles.logoImage}
//             />
//             <span style={navbarStyles.logoText}>
//               परशुराम सेना मध्य प्रदेश <br /> 
//               <span style={{fontSize: '12px', opacity: 0.8}}>ब्राह्मण समाज</span>
//             </span>
//           </Link>

//           {/* Desktop Navigation Links */}
//           <div style={navbarStyles.navLinks}>
//             <Link to="/" style={navbarStyles.navLink} className="nav-link">
//               {content[language].home}
//             </Link>
//             <a href="#about" style={navbarStyles.navLink} className="nav-link">
//               {content[language].about}
//             </a>
//             <a href="#members" style={navbarStyles.navLink} className="nav-link">
//               {content[language].members}
//             </a>
//             <a href="#events" style={navbarStyles.navLink} className="nav-link">
//               {content[language].events}
//             </a>
//             <Link to="/signin" style={navbarStyles.navLink} className="nav-link">
//               {content[language].signin}
//             </Link>
//             <Link to="/signup">
//               <button style={navbarStyles.joinButton} className="join-btn">
//                 {content[language].join}
//               </button>
//             </Link>
//           </div>

//           {/* Controls */}
//           <div style={navbarStyles.controls}>
//             <button 
//               style={navbarStyles.langButton}
//               className="lang-btn"
//               onClick={toggleLanguage}
//             >
//               <Globe size={16} />
//               <span>{language === "hindi" ? "EN" : "हि"}</span>
//             </button>
            
//             {/* Mobile menu button */}
//             <div 
//               style={navbarStyles.hamburger}
//               className="hamburger"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//             </div>
//           </div>
//         </div>

//         {/* Mobile Navigation Menu */}
//         <div style={navbarStyles.mobileMenu}>
//           <div style={navbarStyles.mobileLinks}>
//             <Link 
//               to="/" 
//               style={navbarStyles.mobileLink}
//               className="mobile-link"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               {content[language].home}
//             </Link>
//             <a 
//               href="#about" 
//               style={navbarStyles.mobileLink}
//               className="mobile-link"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               {content[language].about}
//             </a>
//             <a 
//               href="#members" 
//               style={navbarStyles.mobileLink}
//               className="mobile-link"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               {content[language].members}
//             </a>
//             <a 
//               href="#events" 
//               style={navbarStyles.mobileLink}
//               className="mobile-link"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               {content[language].events}
//             </a>
//             <Link 
//               to="/signin" 
//               style={navbarStyles.mobileLink}
//               className="mobile-link"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               {content[language].signin}
//             </Link>
//             <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
//               <button style={{...navbarStyles.joinButton, width: '100%'}} className="join-btn">
//                 {content[language].join}
//               </button>
//             </Link>
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { Menu, X, Globe, User, LogIn, Home, Users, Calendar, Info } from "lucide-react";
import { Link } from "react-router-dom";
import sena from "../assets/parshuram.jpg";

const Navbar = ({ language, setLanguage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const content = {
    hindi: {
      home: "होम",
      about: "हमारे बारे में",
      members: "सदस्य",
      events: "कार्यक्रम",
      // signin: "साइन इन",
      join: "जुड़ें अभी",
    },
    english: {
      home: "Home",
      about: "About",
      members: "Members",
      events: "Events",
      // signin: "Sign In",
      join: "Join Now",
    },
  };

  const toggleLanguage = () => {
    setLanguage(language === "hindi" ? "english" : "hindi");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Update active link based on scroll position
      const sections = document.querySelectorAll("section");
      let current = "home";
      
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          current = section.getAttribute("id");
        }
      });
      
      setActiveLink(current);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarStyles = {
    navbar: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? '0.4rem 0' : '1rem 0',
      background: scrolled 
        ? 'rgba(255, 249, 230, 0.98)' 
        : 'rgba(255, 249, 230, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: scrolled 
        ? '1px solid rgba(139, 0, 0, 0.1)' 
        : '1px solid rgba(255, 215, 0, 0.2)',
      boxShadow: scrolled 
        ? '0 4px 20px rgba(139, 0, 0, 0.1)' 
        : 'none',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      textDecoration: 'none',
      transition: 'transform 0.3s ease',
    },
    logoImage: {
      width: '3.5rem',
      height: '3.5rem',
      borderRadius: '50%',
      border: '3px solid #8B0000',
      objectFit: 'cover',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(139, 0, 0, 0.2)',
    },
    logoText: {
      fontWeight: '700',
      fontSize: '1.1rem',
      color: '#8B0000',
      lineHeight: '1.3',
      fontFamily: '"Noto Sans Devanagari", "Hind Siliguri", sans-serif',
      textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
    },
    logoSubtext: {
      fontSize: '0.85rem',
      opacity: 0.8,
      color: '#A52A2A',
      fontWeight: '500',
    },
    navLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    navLink: {
      textDecoration: 'none',
      color: '#374151',
      fontSize: '1rem',
      fontWeight: '600',
      position: 'relative',
      padding: '0.5rem 0',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.4rem',
    },
    activeNavLink: {
      color: '#8B0000',
    },
    controls: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    },
    langButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      border: '2px solid #8B0000',
      padding: '0.6rem 1.2rem',
      borderRadius: '2rem',
      background: 'transparent',
      cursor: 'pointer',
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#8B0000',
      transition: 'all 0.3s ease',
      boxShadow: '0 2px 8px rgba(139, 0, 0, 0.1)',
    },
    joinButton: {
      background: 'linear-gradient(135deg, #8B0000, #A52A2A)',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '2rem',
      fontSize: '0.9rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(139, 0, 0, 0.25)',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
    },
    hamburger: {
      display: 'none',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '50%',
      background: '#8B0000',
      color: 'white',
      transition: 'all 0.3s ease',
      marginLeft: '1rem',
    },
    mobileMenu: {
      position: 'fixed',
      top: 0,
      right: 0,
      width: '300px',
      height: '100vh',
      background: 'rgba(255, 249, 230, 0.98)',
      backdropFilter: 'blur(20px)',
      boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.15)',
      padding: '5rem 2rem 2rem 2rem',
      transform: isMenuOpen ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      borderLeft: '1px solid rgba(139, 0, 0, 0.1)',
      zIndex: 999,
      display: 'flex',
      flexDirection: 'column',
    },
    mobileLinks: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
    },
    mobileLink: {
      textDecoration: 'none',
      color: '#374151',
      fontSize: '1.1rem',
      fontWeight: '600',
      padding: '0.75rem 0',
      transition: 'color 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      borderBottom: '1px solid rgba(139, 0, 0, 0.1)',
    },
    activeMobileLink: {
      color: '#8B0000',
    },
    closeButton: {
      position: 'absolute',
      top: '1.5rem',
      right: '1.5rem',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '50%',
      background: '#8B0000',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(4px)',
      zIndex: 998,
      opacity: isMenuOpen ? 1 : 0,
      visibility: isMenuOpen ? 'visible' : 'hidden',
      transition: 'all 0.4s ease',
    },
  };

  // CSS for hover effects and responsive design
  const dynamicStyles = `
    .nav-logo:hover {
      transform: scale(1.02);
    }
    .nav-logo:hover img {
      transform: scale(1.05);
      border-color: #FFD700;
      box-shadow: 0 4px 16px rgba(139, 0, 0, 0.3);
    }
    .nav-link:hover {
      color: #8B0000 !important;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 0;
      height: 3px;
      background: #8B0000;
      transition: width 0.3s ease;
      border-radius: 2px;
    }
    .nav-link:hover::after,
    .nav-link.active::after {
      width: 100%;
    }
    .lang-btn:hover {
      background: #8B0000 !important;
      color: white !important;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(139, 0, 0, 0.2) !important;
    }
    .join-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(139, 0, 0, 0.35) !important;
      background: linear-gradient(135deg, #A52A2A, #8B0000) !important;
    }
    .hamburger-btn:hover {
      background: #A52A2A !important;
      transform: scale(1.05);
    }
    .mobile-link:hover {
      color: #8B0000 !important;
    }
    .mobile-link.active {
      color: #8B0000 !important;
    }
    @media (max-width: 1024px) {
      .nav-links {
        display: none !important;
      }
      .hamburger-btn {
        display: flex !important;
        align-items: center;
        justify-content: center;
      }
    }
    @media (max-width: 640px) {
      .logo-text {
        font-size: 0.95rem !important;
      }
      .logo-subtext {
        font-size: 0.75rem !important;
      }
      .lang-btn span {
        display: none;
      }
      .lang-btn {
        padding: 0.6rem !important;
      }
    }
  `;

  const iconComponents = {
    home: Home,
    about: Info,
    members: Users,
    events: Calendar,
    signin: LogIn,
    join: User,
  };

  return (
    <>
      <style>{dynamicStyles}</style>
      
      {/* Overlay for mobile menu */}
      <div 
        style={navbarStyles.overlay} 
        onClick={() => setIsMenuOpen(false)}
      />
      
      <nav style={navbarStyles.navbar}>
        <div style={navbarStyles.container}>
          
          {/* Logo */}
          <Link to="/" style={navbarStyles.logo} className="nav-logo">
            <img 
              src={sena}  
              alt="परशुराम सेना लोगो" 
              style={navbarStyles.logoImage}
            />
            <div>
              <div style={navbarStyles.logoText}>
                परशुराम सेना मध्य प्रदेश
              </div>
              <div style={navbarStyles.logoSubtext}>
                ब्राह्मण समाज
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div style={navbarStyles.navLinks} className="nav-links">
            <Link 
              to="/" 
              style={{
                ...navbarStyles.navLink,
                ...(activeLink === 'home' ? navbarStyles.activeNavLink : {})
              }} 
              className={`nav-link ${activeLink === 'home' ? 'active' : ''}`}
            >
              <Home size={18} />
              {content[language].home}
            </Link>
            <a 
              href="/navabout" 
              style={{
                ...navbarStyles.navLink,
                ...(activeLink === 'about' ? navbarStyles.activeNavLink : {})
              }} 
              className={`nav-link ${activeLink === 'about' ? 'active' : ''}`}
            >
              <Info size={18} />
              {content[language].about}
            </a>
            <a 
              href="#members" 
              style={{
                ...navbarStyles.navLink,
                ...(activeLink === 'members' ? navbarStyles.activeNavLink : {})
              }} 
              className={`nav-link ${activeLink === 'members' ? 'active' : ''}`}
            >
              <Users size={18} />
              {content[language].members}
            </a>
            <a 
              href="/navevents" 
              style={{
                ...navbarStyles.navLink,
                ...(activeLink === 'events' ? navbarStyles.activeNavLink : {})
              }} 
              className={`nav-link ${activeLink === 'events' ? 'active' : ''}`}
            >
              <Calendar size={18} />
              {content[language].events}
            </a>
          </div>

          {/* Controls */}
          <div style={navbarStyles.controls}>
            {/* <Link to="/signin" style={navbarStyles.navLink} className="nav-link">
              <LogIn size={18} />
              {content[language].signin}
            </Link> */}
            
            <Link to="/signup">
              <button style={navbarStyles.joinButton} className="join-btn">
                <User size={18} />
                {content[language].join}
              </button>
            </Link>
            
            {/* <button 
              style={navbarStyles.langButton}
              className="lang-btn"
              onClick={toggleLanguage}
            >
              <Globe size={18} />
              <span>{language === "hindi" ? "EN" : "हिं"}</span>
            </button> */}
            
            {/* Mobile menu button */}
            <div 
              style={navbarStyles.hamburger}
              className="hamburger-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div style={navbarStyles.mobileMenu}>
          <div style={navbarStyles.closeButton} onClick={() => setIsMenuOpen(false)}>
            <X size={24} />
          </div>
          
          <div style={navbarStyles.mobileLinks}>
            <Link 
              to="/" 
              style={{
                ...navbarStyles.mobileLink,
                ...(activeLink === 'home' ? navbarStyles.activeMobileLink : {})
              }}
              className={`mobile-link ${activeLink === 'home' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Home size={20} />
              {content[language].home}
            </Link>
            <a 
              href="#about" 
              style={{
                ...navbarStyles.mobileLink,
                ...(activeLink === 'about' ? navbarStyles.activeMobileLink : {})
              }}
              className={`mobile-link ${activeLink === 'about' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Info size={20} />
              {content[language].about}
            </a>
            <a 
              href="#members" 
              style={{
                ...navbarStyles.mobileLink,
                ...(activeLink === 'members' ? navbarStyles.activeMobileLink : {})
              }}
              className={`mobile-link ${activeLink === 'members' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Users size={20} />
              {content[language].members}
            </a>
            <a 
              href="/navevents" 
              style={{
                ...navbarStyles.mobileLink,
                ...(activeLink === 'events' ? navbarStyles.activeMobileLink : {})
              }}
              className={`mobile-link ${activeLink === 'events' ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <Calendar size={20} />
              {content[language].events}
            </a>
            <Link 
              to="/signin" 
              style={navbarStyles.mobileLink}
              className="mobile-link"
              onClick={() => setIsMenuOpen(false)}
            >
              <LogIn size={20} />
              {content[language].signin}
            </Link>
            <Link 
              to="/signup" 
              style={navbarStyles.mobileLink}
              className="mobile-link"
              onClick={() => setIsMenuOpen(false)}
            >
              <User size={20} />
              {content[language].join}
            </Link>
            
            {/* <button 
              style={{
                ...navbarStyles.langButton, 
                width: '100%', 
                justifyContent: 'center',
                marginTop: '2rem'
              }}
              className="lang-btn"
              onClick={toggleLanguage}
            >
              <Globe size={20} />
              <span>{language === "hindi" ? "Switch to English" : "हिंदी में बदलें"}</span>
            </button> */}
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;