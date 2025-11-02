import React from 'react';

const NavAbout = () => {
    const objectives = [
        {
            number: "१",
            title: "भगवान परशुराम के आदर्शों का प्रचार-प्रसार",
            description: "सत्य, धर्म, न्याय और राष्ट्रभक्ति के मूल्यों को समाज में जीवित रखना।"
        },
        {
            number: "२", 
            title: "ब्राह्मण समाज का संगठन",
            description: "समाज को एकजुट करना, उसकी सांस्कृतिक व सामाजिक पहचान को सशक्त बनाना।"
        },
        {
            number: "३",
            title: "शिक्षा और संस्कारों का प्रसार", 
            description: "युवाओं को शिक्षा, संस्कार और संस्कृति से जोड़ना।"
        },
        {
            number: "४",
            title: "सामाजिक सेवा",
            description: "गरीब, असहाय और जरूरतमंदों की मदद करना, रक्तदान, चिकित्सा, भोजन आदि सेवा कार्य करना।"
        },
        {
            number: "५",
            title: "सांस्कृतिक एवं धार्मिक कार्यक्रम",
            description: "भगवान परशुराम जयंती, धार्मिक उत्सव और सांस्कृतिक आयोजनों के माध्यम से समाज में एकता और गौरव बढ़ाना।"
        },
        {
            number: "६", 
            title: "अन्याय और शोषण के विरुद्ध आवाज उठाना",
            description: "समाज के लोगों के अधिकारों की रक्षा करना और समानता व न्याय के लिए संघर्ष करना।"
        },
        {
            number: "७",
            title: "राष्ट्रीय एकता और देशभक्ति", 
            description: "युवाओं को राष्ट्रप्रेम और कर्तव्यनिष्ठा की ओर प्रेरित करना।"
        }
    ];

    return (
        <>
            <style>
                {`
                .about-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 40px 20px;
                    font-family: 'Segoe UI', 'Nirmala UI', 'Mangal', sans-serif;
                    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
                    min-height: 100vh;
                }

                .hero-section {
                    text-align: center;
                    margin-bottom: 60px;
                    padding: 60px 40px;
                    background: linear-gradient(135deg, #8b0000 0%, #b22222 50%, #dc2626 100%);
                    color: white;
                    border-radius: 20px;
                    box-shadow: 0 20px 40px rgba(139, 0, 0, 0.3);
                    position: relative;
                    overflow: hidden;
                }

                .hero-section::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>');
                }

                .hero-title {
                    font-size: 3.5rem;
                    font-weight: 800;
                    margin-bottom: 20px;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
                    position: relative;
                }

                .hero-subtitle {
                    font-size: 1.4rem;
                    opacity: 0.95;
                    max-width: 600px;
                    margin: 0 auto;
                    line-height: 1.6;
                    position: relative;
                }

                .main-heading {
                    text-align: center;
                    color: #8b0000;
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin-bottom: 50px;
                    position: relative;
                }

                .main-heading::after {
                    content: '';
                    position: absolute;
                    bottom: -10px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 100px;
                    height: 4px;
                    background: linear-gradient(90deg, #8b0000, #dc2626);
                    border-radius: 2px;
                }

                .objectives-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
                    gap: 30px;
                    margin-bottom: 60px;
                }

                .objective-card {
                    background: white;
                    padding: 30px;
                    border-radius: 15px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                    border-left: 5px solid #8b0000;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .objective-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 40px rgba(139, 0, 0, 0.15);
                    border-left-color: #dc2626;
                }

                .objective-number {
                    position: absolute;
                    top: 20px;
                    right: 20px;
                    background: linear-gradient(135deg, #8b0000, #dc2626);
                    color: white;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 700;
                    font-size: 1.2rem;
                    box-shadow: 0 4px 8px rgba(139, 0, 0, 0.3);
                }

                .objective-title {
                    color: #2d3748;
                    font-size: 1.4rem;
                    font-weight: 700;
                    margin-bottom: 15px;
                    line-height: 1.4;
                    padding-right: 50px;
                }

                .objective-description {
                    color: #4a5568;
                    font-size: 1.1rem;
                    line-height: 1.6;
                    margin: 0;
                }

                .mission-section {
                    background: white;
                    padding: 50px;
                    border-radius: 20px;
                    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
                    text-align: center;
                    margin-bottom: 50px;
                    border: 2px solid #e2e8f0;
                    position: relative;
                }

                .mission-section::before {
                    content: '';
                    position: absolute;
                    top: -2px;
                    left: -2px;
                    right: -2px;
                    bottom: -2px;
                    background: linear-gradient(45deg, #8b0000, #dc2626, #8b0000);
                    border-radius: 22px;
                    z-index: -1;
                    opacity: 0.1;
                }

                .mission-title {
                    color: #8b0000;
                    font-size: 2rem;
                    font-weight: 700;
                    margin-bottom: 20px;
                }

                .mission-text {
                    color: #4a5568;
                    font-size: 1.3rem;
                    line-height: 1.8;
                    max-width: 800px;
                    margin: 0 auto;
                    font-weight: 500;
                }

                .values-section {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 25px;
                    margin-top: 50px;
                }

                .value-item {
                    text-align: center;
                    padding: 25px;
                    background: linear-gradient(135deg, #fff5f5, #fed7d7);
                    border-radius: 12px;
                    border: 2px solid #fed7d7;
                }

                .value-icon {
                    font-size: 2.5rem;
                    margin-bottom: 15px;
                    color: #8b0000;
                }

                .value-title {
                    color: #2d3748;
                    font-size: 1.3rem;
                    font-weight: 700;
                    margin-bottom: 10px;
                }

                .value-description {
                    color: #4a5568;
                    font-size: 1rem;
                    line-height: 1.5;
                }

                /* Animation Classes */
                .fade-in {
                    animation: fadeIn 0.8s ease-in;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .stagger-animation > * {
                    animation: fadeIn 0.6s ease-in forwards;
                    opacity: 0;
                }

                .stagger-animation > *:nth-child(1) { animation-delay: 0.1s; }
                .stagger-animation > *:nth-child(2) { animation-delay: 0.2s; }
                .stagger-animation > *:nth-child(3) { animation-delay: 0.3s; }
                .stagger-animation > *:nth-child(4) { animation-delay: 0.4s; }
                .stagger-animation > *:nth-child(5) { animation-delay: 0.5s; }
                .stagger-animation > *:nth-child(6) { animation-delay: 0.6s; }
                .stagger-animation > *:nth-child(7) { animation-delay: 0.7s; }

                /* Responsive Design */
                @media (max-width: 768px) {
                    .about-container {
                        padding: 20px 15px;
                    }

                    .hero-section {
                        padding: 40px 20px;
                        margin-bottom: 40px;
                    }

                    .hero-title {
                        font-size: 2.5rem;
                    }

                    .hero-subtitle {
                        font-size: 1.2rem;
                    }

                    .main-heading {
                        font-size: 2rem;
                    }

                    .objectives-grid {
                        grid-template-columns: 1fr;
                        gap: 20px;
                    }

                    .objective-card {
                        padding: 25px;
                    }

                    .objective-title {
                        font-size: 1.2rem;
                    }

                    .mission-section {
                        padding: 30px 20px;
                    }

                    .mission-text {
                        font-size: 1.1rem;
                    }

                    .values-section {
                        grid-template-columns: 1fr;
                    }
                }

                @media (max-width: 480px) {
                    .hero-title {
                        font-size: 2rem;
                    }

                    .main-heading {
                        font-size: 1.8rem;
                    }

                    .objective-card {
                        padding: 20px;
                    }
                }

                /* Print Styles */
                @media print {
                    .about-container {
                        background: white;
                        padding: 0;
                    }

                    .hero-section {
                        background: #8b0000 !important;
                        -webkit-print-color-adjust: exact;
                    }

                    .objective-card {
                        box-shadow: none;
                        border: 1px solid #ddd;
                    }
                }
                `}
            </style>

            <div className="about-container">
                {/* Hero Section */}
                <div className="hero-section fade-in">
                    <h1 className="hero-title">परशुराम सेना मध्य प्रदेश</h1>
                    <p className="hero-subtitle">
                        धर्म, समाज और राष्ट्र की सेवा में समर्पित - एक ऐसा संगठन जो भगवान परशुराम के आदर्शों को जीवंत रखने के लिए प्रतिबद्ध है
                    </p>
                </div>

                {/* Main Objectives Section */}
                <h2 className="main-heading fade-in">परशुराम सेना मध्य प्रदेश के उद्देश्य</h2>
                
                <div className="objectives-grid stagger-animation">
                    {objectives.map((objective, index) => (
                        <div key={index} className="objective-card">
                            <div className="objective-number">{objective.number}</div>
                            <h3 className="objective-title">{objective.title}</h3>
                            <p className="objective-description">{objective.description}</p>
                        </div>
                    ))}
                </div>

                {/* Mission Statement */}
                <div className="mission-section fade-in">
                    <h3 className="mission-title">हमारा मुख्य उद्देश्य</h3>
                    <p className="mission-text">
                        परशुराम सेना का मुख्य उद्देश्य धर्म, समाज और राष्ट्र सेवा को केंद्र में रखकर 
                        संगठन और जागरूकता फैलाना है। हम समर्पित भाव से समाज के उत्थान और 
                        सांस्कृतिक विरासत के संरक्षण के लिए कार्यरत हैं।
                    </p>
                </div>

                {/* Core Values */}
                <div className="values-section stagger-animation">
                    <div className="value-item">
                        <div className="value-icon">🚩</div>
                        <h4 className="value-title">धर्म</h4>
                        <p className="value-description">सनातन मूल्यों का संरक्षण एवं प्रचार</p>
                    </div>
                    <div className="value-item">
                        <div className="value-icon">🤝</div>
                        <h4 className="value-title">समाज</h4>
                        <p className="value-description">सामाजिक एकता और उत्थान</p>
                    </div>
                    <div className="value-item">
                        <div className="value-icon">🇮🇳</div>
                        <h4 className="value-title">राष्ट्र</h4>
                        <p className="value-description">राष्ट्रभक्ति और देश सेवा</p>
                    </div>
                    <div className="value-item">
                        <div className="value-icon">📚</div>
                        <h4 className="value-title">शिक्षा</h4>
                        <p className="value-description">ज्ञान और संस्कार का प्रसार</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default NavAbout;