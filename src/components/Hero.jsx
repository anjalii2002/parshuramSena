import React, { useState, useEffect } from "react";

const Hero = () => {
  const [navActive, setNavActive] = useState(false);
  const [headerActive, setHeaderActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setHeaderActive(true);
      } else {
        setHeaderActive(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        /* 👇 Saari CSS yaha embed kardi */
        :root {
          --st-patricks-blue: hsl(236, 57%, 28%);
          --ksu-purple: hsl(275, 54%, 33%);
          --chrome-yellow: hsl(39, 100%, 52%);
          --razzmatazz: hsl(335, 87%, 51%);
          --rajah: hsl(29, 99%, 67%);
          --white: hsl(0, 0%, 100%);
          --gradient-1: linear-gradient(
            90deg,
            hsl(231, 68%, 21%) 0,
            var(--ksu-purple) 51%,
            hsl(231, 68%, 21%)
          );
          --gradient-2: linear-gradient(90deg, var(--razzmatazz), var(--rajah));
        }

        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
        }

        .header {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          padding: 15px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: 0.3s ease;
          z-index: 10;
        }

        .header.active {
          position: fixed;
          background: var(--white);
          box-shadow: 0 2px 15px rgba(0,0,0,0.1);
          color: var(--st-patricks-blue);
        }

        .logo {
          font-size: 2rem;
          font-weight: bold;
          color: inherit;
          text-decoration: none;
        }

        .nav-open-btn, .nav-close-btn {
          font-size: 2rem;
          cursor: pointer;
          display: none;
          background: none;
          border: none;
        }

        .navbar {
          display: flex;
          gap: 20px;
        }

        .navbar a {
          text-decoration: none;
          font-weight: 600;
          color: inherit;
        }

        .btn {
          background: var(--gradient-2);
          border: none;
          padding: 10px 20px;
          border-radius: 25px;
          color: var(--white);
          cursor: pointer;
          font-weight: 600;
        }

        .hero {
          background: var(--gradient-1);
          color: var(--white);
          padding: 120px 40px 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 100vh;
        }

        .hero-content {
          max-width: 500px;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--chrome-yellow);
          margin-bottom: 15px;
        }

        .hero-title {
          font-size: 3.5rem;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .hero-text {
          font-size: 1.2rem;
          margin-bottom: 30px;
        }

        .hero-banner img {
          max-width: 600px;
          width: 100%;
          animation: floatAnim 3s ease-in-out infinite;
        }

        @keyframes floatAnim {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .navbar {
            position: fixed;
            top: 0;
            left: -100%;
            flex-direction: column;
            background: var(--white);
            height: 100vh;
            width: 250px;
            padding: 50px 20px;
            transition: 0.3s ease;
          }

          .navbar.active {
            left: 0;
          }

          .nav-open-btn {
            display: block;
          }

          .nav-close-btn {
            display: block;
            margin-bottom: 30px;
          }

          .hero {
            flex-direction: column;
            text-align: center;
          }

          .hero-banner {
            margin-top: 40px;
          }
        }
      `}</style>

      {/* Header */}
      <header className={`header ${headerActive ? "active" : ""}`}>
        <a href="/" className="logo">Parshuram Sena</a>
        <nav className={`navbar ${navActive ? "active" : ""}`}>
          <button className="nav-close-btn" onClick={() => setNavActive(false)}>✕</button>
          <a href="#home" onClick={() => setNavActive(false)}>Home</a>
          <a href="#about" onClick={() => setNavActive(false)}>About</a>
          <a href="#services" onClick={() => setNavActive(false)}>Services</a>
          <a href="#features" onClick={() => setNavActive(false)}>Features</a>
          <a href="#contact" onClick={() => setNavActive(false)}>Contact</a>
        </nav>
        <button className="btn">Get A Quote</button>
        <button className="nav-open-btn" onClick={() => setNavActive(true)}>☰</button>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-subtitle">We Are Warriors of Dharma</p>
          <h1 className="hero-title">We Design Interfaces<br />That Users Love</h1>
          <p className="hero-text">
            Morbi sed lacus nec risus finibus feugiat et fermentum nibh.
            Pellentesque vitae ante at elit fringilla ac at purus.
          </p>
          <button className="btn">Learn More</button>
        </div>
        <figure className="hero-banner">
          <img
            src="https://raw.githubusercontent.com/codewithsadee/desinic/master/assets/images/hero-banner.png"
            alt="Hero Banner"
          />
        </figure>
      </section>
    </>
  );
};

export default Hero;
