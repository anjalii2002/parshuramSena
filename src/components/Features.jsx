import React from 'react';

const Features = () => {
  const objectives = [
    {
      id: 1,
      title: "संस्कार एवं संस्कृति का संरक्षण",
      points: [
        "सनातन धर्म, वेद, पुराण, उपनिषद, स्मृति, रामायण, महाभारत तथा अन्य शास्त्रों के अध्ययन, प्रचार-प्रसार एवं आचरण को बढ़ावा देना।",
        "धार्मिक एवं सांस्कृतिक परंपराओं का संरक्षण कर उन्हें नई पीढ़ी तक पहुँचाना।"
      ]
    },
    {
      id: 2,
      title: "युवा शक्ति को जागृत करना",
      points: [
        "युवाओं में राष्ट्रभक्ति, समाजसेवा, नैतिकता एवं जीवन मूल्यों का विकास करना।",
        "खेलकूद, योग, आध्यात्मिक शिविर, नेतृत्व प्रशिक्षण एवं संस्कार वर्गों का आयोजन।"
      ]
    },
    {
      id: 3,
      title: "गुरु-शिष्य परंपरा का पुनर्जीवन",
      points: [
        "योग्य आचार्यों और विद्वानों के मार्गदर्शन में वैदिक शिक्षा एवं धार्मिक ज्ञान का प्रसार।",
        "ब्राह्मण युवाओं को ज्योतिष, कर्मकांड, संस्कृत एवं शास्त्र अध्ययन में प्रशिक्षित करना।"
      ]
    },
    {
      id: 4,
      title: "समाज में एकता एवं सहयोग",
      points: [
        "ब्राह्मण समाज के सभी वर्गों में आपसी मेलजोल और सहयोग की भावना विकसित करना।",
        "विवाह, उपनयन, यज्ञ, संस्कार आदि में सामूहिक आयोजन की व्यवस्था करना।"
      ]
    },
    {
      id: 5,
      title: "धार्मिक सेवा एवं तीर्थ संरक्षण",
      points: [
        "मंदिरों, तीर्थस्थलों और परंपरागत धार्मिक स्थलों का संरक्षण एवं विकास।",
        "गंगा, नर्मदा एवं अन्य पवित्र नदियों के तटों पर स्वच्छता और सेवा कार्य।"
      ]
    },
    {
      id: 6,
      title: "शैक्षणिक और सामाजिक उत्थान",
      points: [
        "आर्थिक रूप से कमजोर ब्राह्मण छात्रों को छात्रवृत्ति, किताबें, कोचिंग एवं अन्य सहायता प्रदान करना।",
        "बेरोजगार युवाओं को रोजगार, स्वरोजगार एवं व्यवसायिक प्रशिक्षण उपलब्ध कराना।"
      ]
    },
    {
      id: 7,
      title: "धर्मरक्षा एवं सनातन गौरव",
      points: [
        "भगवान परशुराम के आदर्शों के आधार पर अन्याय, अत्याचार और अधर्म के विरुद्ध आवाज़ उठाना।",
        "सनातन संस्कृति, पर्व-त्योहार और व्रत-उपवास की परंपरा को पुनर्जीवित करना।"
      ]
    },
    {
      id: 8,
      title: "सामूहिक सामाजिक सेवा कार्य",
      points: [
        "आपदा, अकाल, बाढ़, महामारी आदि में राहत एवं सहायता कार्य करना।",
        "रक्तदान, नेत्रदान, स्वास्थ्य शिविर एवं नि:शुल्क भोजन वितरण जैसी सेवाएं चलाना।"
      ]
    },
    {
      id: 9,
      title: "सरकारी योजनाओं का प्रचार-प्रसार एवं लाभ",
      points: [
        "केंद्र एवं राज्य सरकार द्वारा चलाई जा रही जनकल्याणकारी योजनाओं, छात्रवृत्ति, स्वरोजगार, स्वास्थ्य, आवास, शिक्षा एवं कौशल विकास योजनाओं की जानकारी समाज में पहुँचाना।",
        "पात्र लाभार्थियों का चयन कर उन्हें योजना का लाभ दिलाने हेतु मार्गदर्शन एवं सहयोग प्रदान करना।",
        "डिजिटल माध्यमों से आवेदन प्रक्रिया में सहायता करना और सरकारी विभागों से समन्वय स्थापित करना।"
      ]
    }
  ];

  return (
    <>
    <style>
        {
            `
            /* Google Fonts Import */
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap');

/* Base Styles */
.objectives-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: 'Noto Sans Devanagari', Arial, sans-serif;
  background: linear-gradient(135deg, #faf5e6 0%, #fff8dc 100%);
  min-height: 100vh;
  line-height: 1.7;
}

/* Header Section */
.header-section {
  text-align: center;
  margin-bottom: 50px;
  position: relative;
}

.main-title {
  font-size: 2.8rem;
  font-weight: 700;
  color: #8B4513;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
  letter-spacing: 1px;
}

.subtitle {
  font-size: 1.8rem;
  font-weight: 600;
  color: #CD853F;
  margin-bottom: 20px;
}

.decorative-line {
  width: 120px;
  height: 4px;
  background: linear-gradient(90deg, #8B4513 0%, #CD853F 50%, #8B4513 100%);
  margin: 0 auto;
  border-radius: 2px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Objectives Grid */
.objectives-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 30px;
  margin-bottom: 50px;
}

/* Objective Cards */
.objective-card {
  background: white;
  border-radius: 15px;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
  padding: 25px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
}

.objective-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #8B4513, #CD853F);
}

.objective-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 35px rgba(0,0,0,0.15);
  border-color: #CD853F;
}

/* Objective Header */
.objective-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 15px;
}

.objective-number {
  background: linear-gradient(135deg, #8B4513, #CD853F);
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.2rem;
  box-shadow: 0 4px 10px rgba(139, 69, 19, 0.3);
  flex-shrink: 0;
}

.objective-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #8B4513;
  margin: 0;
  flex: 1;
}

/* Objective Points */
.objective-points {
  list-style: none;
  padding: 0;
  margin: 0;
}

.objective-point {
  padding: 12px 0;
  color: #444;
  font-size: 1rem;
  position: relative;
  padding-left: 25px;
  border-bottom: 1px solid #f0f0f0;
}

.objective-point:last-child {
  border-bottom: none;
}

.objective-point::before {
  content: '•';
  color: #CD853F;
  font-size: 1.2rem;
  font-weight: bold;
  position: absolute;
  left: 0;
  top: 12px;
}

.objective-point:hover {
  color: #8B4513;
  background-color: #faf5e6;
  margin: 0 -10px;
  padding-left: 35px;
  padding-right: 10px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

/* Footer Section */
.footer-section {
  text-align: center;
  margin-top: 60px;
}

.footer-decoration {
  width: 200px;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #CD853F 50%, transparent 100%);
  margin: 0 auto 20px;
}

.footer-text {
  font-size: 1.1rem;
  font-weight: 500;
  color: #8B4513;
  font-style: italic;
  margin: 0;
}

/* Responsive Design */
@media (max-width: 768px) {
  .objectives-container {
    padding: 20px 15px;
  }
  
  .main-title {
    font-size: 2.2rem;
  }
  
  .subtitle {
    font-size: 1.5rem;
  }
  
  .objectives-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .objective-card {
    padding: 20px;
  }
  
  .objective-title {
    font-size: 1.1rem;
  }
  
  .objective-point {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .main-title {
    font-size: 1.8rem;
  }
  
  .subtitle {
    font-size: 1.3rem;
  }
  
  .objective-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .objective-number {
    width: 35px;
    height: 35px;
    font-size: 1rem;
  }
}

/* Print Styles */
@media print {
  .objectives-container {
    background: white;
    box-shadow: none;
  }
  
  .objective-card {
    box-shadow: none;
    border: 1px solid #ccc;
    break-inside: avoid;
  }
  
  .objective-card:hover {
    transform: none;
  }
}

/* Animation for Cards */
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

.objective-card {
  animation: fadeInUp 0.6s ease forwards;
}

.objective-card:nth-child(even) {
  animation-delay: 0.1s;
}

.objective-card:nth-child(odd) {
  animation-delay: 0.2s;
}

/* Accessibility */
.objective-card:focus {
  outline: 2px solid #8B4513;
  outline-offset: 2px;
}

.objective-point:focus {
  outline: 1px solid #CD853F;
  outline-offset: 1px;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .objective-card {
    border: 2px solid #000;
  }
  
  .objective-title, .main-title, .subtitle {
    color: #000;
  }
  
  .objective-point {
    color: #000;
  }
}`
        }
    </style>
    <div className="objectives-container">
      <div className="header-section">
        <h1 className="main-title">परशुराम सेना मध्य प्रदेश</h1>
        <h2 className="subtitle">उद्देश्य (संशोधित)</h2>
        <div className="decorative-line"></div>
      </div>
      
      <div className="objectives-grid">
        {objectives.map((objective) => (
          <div key={objective.id} className="objective-card">
            <div className="objective-header">
              <span className="objective-number">{objective.id}</span>
              <h3 className="objective-title">{objective.title}</h3>
            </div>
            <ul className="objective-points">
              {objective.points.map((point, index) => (
                <li key={index} className="objective-point">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      {/* <div className="footer-section">
        <div className="footer-decoration"></div>
        <p className="footer-text">श्री परशुराम जी के आदर्शों पर आधारित सेवा एवं संस्कार</p>
      </div> */}
    </div></>
  );
};

export default Features;