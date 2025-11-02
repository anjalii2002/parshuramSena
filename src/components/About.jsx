import React, { useState, useMemo } from 'react';
import { User, Search, Briefcase, Phone, ChevronDown, Award, Filter, X } from 'lucide-react';

// Local images import
import img1 from "../assets/img1.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";
import img9 from "../assets/anupshukla.jpeg";
import img10 from "../assets/mukeshchaturvedi.jpeg";

// Data
const allLeaders = [
  { name: "पंडित विष्णु राजोरिया", role: "संरक्षक", phone: "9827060295", photo: img5, category: "संरक्षक" },
  { name: "पंडित राकेश चतुर्वेदी", role: "संस्थापक संरक्षक", phone: "9425004759", photo: img7, category: "संरक्षक" },
  { name: "पंडित श्री जितेंद्र ओझा", role: "संस्थापक संरक्षक", phone: "9926125600", photo: img8, category: "संरक्षक" },
  { name: "पंडित सुरेंद्र चतुर्वेदी", role: "मार्गदर्शक", phone: "9827350462", photo: "", category: "मार्गदर्शक" },
  { name: "पंडित नर्मदा प्रसाद भार्गव", role: "मार्गदर्शक", phone: "9516360348", photo: "", category: "मार्गदर्शक" },
  { name: "पंडित देवेंद्र शास्त्री", role: "मार्गदर्शक", phone: "9425085178", photo: "", category: "मार्गदर्शक" },
  { name: "पंडित भरत तिवारी", role: "मार्गदर्शक", phone: "9425171966", photo: "", category: "मार्गदर्शक" },
  { name: "पंडित राजीव शर्मा", role: "मार्गदर्शक", phone: "9926223473", photo: "", category: "मार्गदर्शक" },
  { name: "पंडित अनूप बाजपेई", role: "संस्थापक संरक्षक", phone: "9827277888", photo: img6, category: "प्रदेश पदाधिकारी" },
  { name: "पंडित मुकेश चतुर्वेदी", role: "प्रदेश संयोजक", phone: "9826321402", photo: img10, category: "प्रदेश पदाधिकारी" },
  { name: "पंडित अनूप शुक्ला", role: "प्रदेश अध्यक्ष", phone: "9826670069", photo: img9, category: "प्रदेश पदाधिकारी" },
  { name: "पंडित प्रेम गुरु", role: "प्रदेश कार्यकारी अध्यक्ष", phone: "9479784600", photo: img1, category: "प्रदेश पदाधिकारी" },
  { name: "पंडित सुधीर शर्मा", role: "प्रदेश कार्यकारी अध्यक्ष", phone: "9926312881", photo: "", category: "प्रदेश पदाधिकारी" },
  { name: " पंडित कमलेश त्यागी", role: "प्रदेश उपाध्यक्ष", phone: "9926323094", photo: "", category: "प्रदेश पदाधिकारी" },

    { name: "पंडित तनिष त्यागी", role: "सीहोर अध्यक्ष ", phone: "8964997467 ", photo: "", category: "सीहोर अध्यक्ष " },
    { name: "पंडित अशिष चतुर्वेदी", role: "झाबुआ अध्यक्ष ", phone: " 7000626388", photo: "", category: " झाबुआ अध्यक्ष" },
    { name: "पंडित अजय शर्मा,", role: " अलीराजपुर अध्यक्ष", phone: " 9827800477", photo: "", category: "अलीराजपुर अध्यक्ष " },
    { name: "पंडित राजेश शर्मा, ", role: "सोनकच्छ अध्यक्ष ", phone: " 9039620786", photo: "", category: " " },
    { name: " पंडित मनमोहन शर्मा ", role: "रायसेन अध्यक्ष ", phone: "9165148987 ", photo: "", category: " " },
    { name: " पंडित मंगल शर्मा", role: " सरंगपुर अध्यक्ष", phone: "8223910761 ", photo: "", category: " सरंगपुर अध्यक्ष" },
    { name: " पंडित नीरज द्विवेदी", role: " नीरज द्विवेदी", phone: "9926373111 ", photo: "", category: " " },
    { name: "पंडित अमन दुबे", role: "हरदा अध्यक्ष ", phone: "8463000383 ", photo: "", category: " हरदा अध्यक्ष" },
    { name: "पंडित नमन दुबे ", role: "इंदौर विधि प्रकोष्ठ", phone: "9827218841 ", photo: "", category: " इंदौर विधि प्रकोष्ठ" },
    { name: "पंडित  पियुष", role: "उज्जैन अध्यक्ष ", phone: "9039537926 ", photo: "", category: " " },
    { name: "पंडित दीपक शुक्ला ", role: " प्रदेश प्रवक्ता इंदौर", phone: "91315 ", photo: "", category: "प्रदेश प्रवक्ता " },
    { name: "पंडित संजय शुक्ला", role: " संरक्षक", phone: " 9522261000", photo: "", category: " " },
    { name: "पंडित राजेश नायक ", role: "ग्वालियर जिला अध्यक्ष ", phone: "8425778222 ", photo: "", category: " ग्वालियर जिला अध्यक्ष" },
    { name: "पंडित  मनीष मिश्रा,", role: "खरगोन अध्यक्ष ", phone: "9425333055 ", photo: "", category: " " },
    { name: "पंडित आनंद शर्मा", role: " धरमपुरी अध्यक्ष", phone: " 9584780244", photo: "", category: " " },
    { name: "पंडित दीपक शर्मा ", role: " ", phone: "9827211151 ", photo: "", category: " " },
    { name: "पंडित चेतन भार्गव", role: " संगठन मंत्री", phone: "9424495465 ", photo: "", category: " " },
    { name: "पंडित  ईशान उपाध्याय", role: "भोपाल जिला अध्यक्ष", phone: "7999993353 ", photo: "", category: " " },
    { name: "पंडित  एस. के. चतुर्वेदी", role: "नरसिंहपुर अध्यक्ष ", phone: "9425168501", photo: "", category: " " },

    // { name: "पंडित  ", role: " ", phone: "", photo: "", category: " " },
    { name: "पंडित अजय मिश्रा ", role: "भोपाल संभाग अध्यक्ष ", phone: "9425027097", photo: "", category: " " },
    { name: "पंडित  सुनील उपाध्याय ", role: "भोपाल पदाधिकारी ", phone: "9424455770", photo: "", category: " " },
    { name: "पंडित मुकेश बसेदिया ", role: "नरसिंहपुर जिला अध्यक्ष ", phone: "9893659260", photo: "", category: " " },
    { name: "पंडित विजय पांडे, ", role: "छिंदवाड़ा जिला अध्यक्ष ", phone: "9425872444", photo: "", category: " " },
    { name: "पंडित विश्वास पांडे ", role: "धार जिला अध्यक्ष ", phone: "9425045646", photo: "", category: " " },
    { name: "पंडित सुनील मिश्रा ", role: "मंडला जिला अध्यक्ष", phone: "8718031014", photo: "", category: " " },
    { name: "पंडित कमल मिश्रा ", role: "सीधी जिला अध्यक्ष ", phone: "", photo: "", category: " " },
    { name: "पंडित अरविंद शुक्ला ", role: " ", phone: "", photo: "", category: " " },
    { name: "पंडित सीधी जिला अध्यक्ष ", role: " सिवनी जिला अध्यक्ष", phone: "9425426654", photo: "", category: " " },
    { name: "पंडित  दिनेश द्विवेदी,", role: " आगर मालवा जिला अध्यक्ष", phone: "8406865010", photo: "", category: " " },
    { name: "पंडित आनंद दीक्षित ", role: "नागदा अध्यक्ष ", phone: "96304387087", photo: "", category: " " },
    { name: "पंडित  वसंत तिवारी", role: " उमरिया अध्यक्ष", phone: "9713334017", photo: "", category: " " },

    { name: "पंडित मुकेश चौबे ", role: " छतरपुर अध्यक्ष", phone: " 7999717836", photo: "", category: " " },

        { name: "पंडित संदीप चौराहा ", role: " पन्ना अध्यक्ष", phone: "9903205200 ", photo: "", category: " " },
    { name: "पंडित   भीष्म द्विवेदी", role: "मंडला ", phone: "6261549184 ", photo: "", category: " " },
    { name: "पंडित अनुराग लोखंडे ", role: "रतलाम अध्यक्ष ", phone: "9425329011 ", photo: "", category: " " },
    { name: "पंडित  राकेश नागौरी", role: " बागली अध्यक्ष", phone: "9329812292 ", photo: "", category: " " },
    { name: "पंडित विवेक जोशी ", role: "उज्जैन अध्यक्ष ", phone: "9425720116 ", photo: "", category: " " },
    { name: "पंडित जयकृष्ण तिवारी, शहडोल अध्यक्ष ", role: " ", phone: " 7974577380", photo: "", category: " " },
    { name: "पंडित हेमंत व्यास, शाजापुर अध्यक्ष ", role: " ", phone: "7489425535 ", photo: "", category: " " },

    { name: "पंडित राम लखन बुडोटिया, शिवपुरी अध्यक्ष ", role: " ", phone: "8319065388 ", photo: "", category: " " },
    { name: "पंडित विनय चतुर्वेदी, बिना अध्यक्ष ", role: " ", phone: " 7987928937", photo: "", category: " " },
    { name: "पंडित  सिद्धार्थ व्यास, बुरहानपुर अध्यक्ष ", role: " ", phone: "8987490340 ", photo: "", category: " " },
    { name: "पंडित हरिश शुक्ला, बेटूल अध्यक्ष ", role: " ", phone: " 9425657067", photo: "", category: " " },
    { name: "पंडित विजय लक्ष्मी शुक्ला, सिंगरौली अध्यक्ष ", role: " ", phone: " 9589202109", photo: "", category: " " },
    { name: "पंडित राजकुमार गौतम, मैहर अध्यक्ष ", role: " ", phone: "8881979555 ", photo: "", category: " " },
    { name: "पंडित मयूर उपासने, बादवानी अध्यक्ष ", role: " ", phone: "9479457165 ", photo: "", category: " " },
    { name: "पंडित राम बुधौलिया, दतिया अध्यक्ष ", role: " ", phone: "6261639063 ", photo: "", category: " " },
    { name: "पंडित  राजेश शर्मा, जबलपुर अध्यक्ष", role: " ", phone: " 9425833557", photo: "", category: " " },
    { name: "पंडित  रोहित गुरु, सागर अध्यक्ष", role: " ", phone: " 9589300623", photo: "", category: " " },
    { name: "पंडित  ", role: " ", phone: " ", photo: "", category: " " },
    { name: "पंडित  ", role: " ", phone: " ", photo: "", category: " " },


            { name: "पंडित  ", role: " ", phone: " ", photo: "", category: " " },


  ];

const categories = ["सभी", ...new Set(allLeaders.map(leader => leader.category))];
const LEADERS_PER_PAGE = 12;

const LeadersPage = () => {
  const [activeCategory, setActiveCategory] = useState("सभी");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filteredLeaders = useMemo(() => {
    let filtered = allLeaders;

    if (activeCategory !== "सभी") {
      filtered = filtered.filter(leader => leader.category === activeCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        leader =>
          leader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          leader.role.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return filtered;
  }, [activeCategory, searchTerm]);

  const totalPages = Math.ceil(filteredLeaders.length / LEADERS_PER_PAGE);
  const displayedLeaders = filteredLeaders.slice(0, currentPage * LEADERS_PER_PAGE);

  const handleLoadMore = () => {
    setCurrentPage(prevPage => prevPage + 1);
  };

  const LeaderCard = ({ leader, delay }) => {
    return (
      <div className="leader-card" style={{ '--delay': `${delay * 0.1}s` }}>
        <div className="leader-photo-wrapper">
          {leader.photo ? (
            <img
              src={leader.photo}
              alt={leader.name}
              className="leader-image"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling?.classList.remove("hidden");
              }}
            />
          ) : (
            <div className="leader-placeholder">
              <User className="placeholder-icon" />
            </div>
          )}
          <div className="leader-category-badge">{leader.category}</div>
        </div>
        <div className="leader-info">
          <h3 className="leader-name">{leader.name}</h3>
          <p className="leader-role"><Award size={14} /> {leader.role}</p>
          {leader.phone && (
            <div className="leader-contact">
              <Phone size={14} />
              <a href={`tel:${leader.phone}`} className="leader-phone">{leader.phone}</a>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="leaders-page">
      <header className="hero-header">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">
              <User className="hero-icon" />
              हमारे पदाधिकारी
            </span>
            <h1 className="hero-title">परशुराम सेना के गौरवशाली सदस्य</h1>
            <p className="hero-subtitle">संगठन को सशक्त बनाने वाले हमारे प्रमुख नेताओं और कार्यकर्ताओं को जानें।</p>
          </div>
          <div className="hero-graphic">
            <div className="graphic-circle graphic-circle-1"></div>
            <div className="graphic-circle graphic-circle-2"></div>
            <div className="graphic-circle graphic-circle-3"></div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section className="leaders-section">
          <div className="section-header">
            <div className="section-title-container">
              <div className="section-icon-wrapper">
                <Briefcase className="section-icon" />
              </div>
              <div>
                <h2 className="section-title">संगठन के सदस्य</h2>
                <p className="section-subtitle">पदानुसार सदस्यों की सूची</p>
              </div>
            </div>
            
            <div className="search-container">
              <div className="search-bar">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="नाम या पद से खोजें..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                />
                {searchTerm && (
                  <button 
                    className="clear-search"
                    onClick={() => setSearchTerm("")}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              
              <button 
                className="filter-toggle"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={18} />
                फिल्टर
              </button>
            </div>
          </div>

          <div className={`category-tabs-container ${showFilters ? 'visible' : ''}`}>
            <div className="category-tabs">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`category-tab ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    setCurrentPage(1);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {displayedLeaders.length > 0 ? (
            <div className="leaders-grid">
              {displayedLeaders.map((leader, idx) => (
                <LeaderCard key={leader.name + idx} leader={leader} delay={idx} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <div className="no-results-icon">
                <Search size={48} />
              </div>
              <h3>कोई परिणाम नहीं मिला</h3>
              <p>कृपया अपने खोज शब्द बदलें या फ़िल्टर समायोजित करें</p>
            </div>
          )}

          {filteredLeaders.length > displayedLeaders.length && (
            <div className="load-more-container">
              <button className="load-more-button" onClick={handleLoadMore}>
                और सदस्य देखें <ChevronDown size={20} />
              </button>
            </div>
          )}
          
          {filteredLeaders.length > 0 && currentPage === totalPages && displayedLeaders.length === filteredLeaders.length && (
            <p className="all-loaded-message">सभी सदस्यों को लोड कर दिया गया है!</p>
          )}
        </section>
      </main>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@300;400;500;600;700&display=swap');
        
        :root {
          --primary-color: #8B4513;
          --primary-light: #A0522D;
          --secondary-color: #DAA520;
          --accent-color: #CD853F;
          --text-primary: #2D2D2D;
          --text-secondary: #5A5A5A;
          --text-light: #FFFFFF;
          --bg-primary: #FDF6E3;
          --bg-secondary: #FFFFFF;
          --bg-card: #FFFFFF;
          --border-color: #E8E8E8;
          --shadow-light: 0 4px 12px rgba(0, 0, 0, 0.05);
          --shadow-medium: 0 8px 24px rgba(0, 0, 0, 0.1);
          --shadow-heavy: 0 12px 36px rgba(0, 0, 0, 0.15);
          --border-radius: 16px;
          --border-radius-sm: 8px;
          --spacing-unit: 8px;
        }
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        .leaders-page {
          font-family: 'Noto Sans Devanagari', sans-serif;
          background: var(--bg-primary);
          min-height: 100vh;
          color: var(--text-primary);
          line-height: 1.6;
        }
        
        /* Hero Header */
        .hero-header {
          position: relative;
          background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
          color: var(--text-light);
          padding: calc(var(--spacing-unit) * 8) calc(var(--spacing-unit) * 4);
          overflow: hidden;
        }
        
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.1;
        }
        
        .hero-content {
          position: relative;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: calc(var(--spacing-unit) * 6);
        }
        
        .hero-text {
          flex: 1;
        }
        
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: calc(var(--spacing-unit) * 2);
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50px;
          padding: calc(var(--spacing-unit) * 1.5) calc(var(--spacing-unit) * 3);
          margin-bottom: calc(var(--spacing-unit) * 4);
          font-size: 0.95rem;
          font-weight: 500;
          box-shadow: var(--shadow-light);
        }
        
        .hero-icon {
          width: 18px;
          height: 18px;
        }
        
        .hero-title {
          font-size: 2.8rem;
          font-weight: 700;
          margin: 0 0 calc(var(--spacing-unit) * 2) 0;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          line-height: 1.2;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          font-weight: 400;
          opacity: 0.9;
          margin: 0;
          max-width: 500px;
        }
        
        .hero-graphic {
          position: relative;
          width: 280px;
          height: 280px;
          flex-shrink: 0;
          display: none; /* Hidden on mobile, show on larger screens */
        }
        
        .graphic-circle {
          position: absolute;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.1);
        }
        
        .graphic-circle-1 {
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }
        
        .graphic-circle-2 {
          width: 70%;
          height: 70%;
          top: 15%;
          left: 15%;
        }
        
        .graphic-circle-3 {
          width: 40%;
          height: 40%;
          top: 30%;
          left: 30%;
          background: rgba(255, 255, 255, 0.05);
        }
        
        /* Main Content */
        .main-content {
          max-width: 1200px;
          margin: calc(var(--spacing-unit) * -4) auto 0 auto;
          padding: 0 calc(var(--spacing-unit) * 4) calc(var(--spacing-unit) * 8) calc(var(--spacing-unit) * 4);
          position: relative;
          z-index: 3;
        }
        
        /* Leaders Section */
        .leaders-section {
          background: var(--bg-secondary);
          border-radius: var(--border-radius);
          padding: calc(var(--spacing-unit) * 6);
          box-shadow: var(--shadow-medium);
        }
        
        .section-header {
          display: flex;
          flex-direction: column;
          gap: calc(var(--spacing-unit) * 4);
          margin-bottom: calc(var(--spacing-unit) * 6);
          padding-bottom: calc(var(--spacing-unit) * 4);
          border-bottom: 1px solid var(--border-color);
        }
        
        .section-title-container {
          display: flex;
          align-items: flex-start;
          gap: calc(var(--spacing-unit) * 3);
        }
        
        .section-icon-wrapper {
          background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
          padding: calc(var(--spacing-unit) * 2.5);
          border-radius: var(--border-radius-sm);
          box-shadow: var(--shadow-light);
          flex-shrink: 0;
        }
        
        .section-icon {
          width: 24px;
          height: 24px;
          color: white;
        }
        
        .section-title {
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
          color: var(--text-primary);
        }
        
        .section-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin: calc(var(--spacing-unit) * 0.5) 0 0 0;
        }
        
        .search-container {
          display: flex;
          gap: calc(var(--spacing-unit) * 3);
          align-items: center;
        }
        
        .search-bar {
          position: relative;
          flex-grow: 1;
        }
        
        .search-bar input {
          width: 100%;
          padding: calc(var(--spacing-unit) * 2.5) calc(var(--spacing-unit) * 10) calc(var(--spacing-unit) * 2.5) calc(var(--spacing-unit) * 12);
          border: 1px solid var(--border-color);
          border-radius: 50px;
          font-size: 1rem;
          color: var(--text-primary);
          background: #F9FAFB;
          transition: all 0.3s ease;
          box-shadow: var(--shadow-light);
        }
        
        .search-bar input::placeholder {
          color: var(--text-secondary);
        }
        
        .search-bar input:focus {
          outline: none;
          border-color: var(--primary-color);
          box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.2);
          background: var(--bg-secondary);
        }
        
        .search-icon {
          position: absolute;
          left: calc(var(--spacing-unit) * 4);
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-secondary);
          pointer-events: none;
        }
        
        .clear-search {
          position: absolute;
          right: calc(var(--spacing-unit) * 4);
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 4px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .clear-search:hover {
          background: #F3F4F6;
          color: var(--text-primary);
        }
        
        .filter-toggle {
          display: flex;
          align-items: center;
          gap: calc(var(--spacing-unit) * 1.5);
          background: var(--bg-secondary);
          color: var(--text-primary);
          padding: calc(var(--spacing-unit) * 2) calc(var(--spacing-unit) * 3);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-sm);
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: var(--shadow-light);
        }
        
        .filter-toggle:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }
        
        /* Category Tabs */
        .category-tabs-container {
          margin-bottom: calc(var(--spacing-unit) * 6);
          display: none;
        }
        
        .category-tabs-container.visible {
          display: block;
        }
        
        .category-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: calc(var(--spacing-unit) * 2);
        }
        
        .category-tab {
          background: #F3F4F6;
          color: var(--text-secondary);
          padding: calc(var(--spacing-unit) * 2) calc(var(--spacing-unit) * 4);
          border: 1px solid var(--border-color);
          border-radius: 50px;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        
        .category-tab:hover {
          background: #E5E7EB;
          color: var(--text-primary);
        }
        
        .category-tab.active {
          background: var(--primary-color);
          color: white;
          border-color: var(--primary-color);
          box-shadow: var(--shadow-light);
        }
        
        /* Leader Cards Grid */
        .leaders-grid {
          display: grid;
          gap: calc(var(--spacing-unit) * 4);
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        }
        
        .leader-card {
          background: var(--bg-card);
          border-radius: var(--border-radius);
          padding: calc(var(--spacing-unit) * 4);
          box-shadow: var(--shadow-light);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          animation: slideInUp 0.6s ease-out forwards;
          animation-delay: var(--delay);
          opacity: 0;
          transform: translateY(20px);
        }
        
        @keyframes slideInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .leader-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-heavy);
          border-color: var(--primary-color);
        }
        
        .leader-photo-wrapper {
          position: relative;
          width: 100px;
          height: 100px;
          margin-bottom: calc(var(--spacing-unit) * 3);
        }
        
        .leader-image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #F3F4F6;
          box-shadow: var(--shadow-light);
        }
        
        .leader-placeholder {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #F3F4F6;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid #E5E7EB;
        }
        
        .placeholder-icon {
          width: 40px;
          height: 40px;
          color: #9CA3AF;
        }
        
        .leader-category-badge {
          position: absolute;
          bottom: 0;
          right: 0;
          background: var(--secondary-color);
          color: var(--text-primary);
          font-size: 0.7rem;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 20px;
          box-shadow: var(--shadow-light);
        }
        
        .leader-info {
          width: 100%;
        }
        
        .leader-name {
          font-size: 1.3rem;
          font-weight: 600;
          margin: 0 0 calc(var(--spacing-unit) * 1) 0;
          color: var(--text-primary);
        }
        
        .leader-role {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--primary-color);
          margin: 0 0 calc(var(--spacing-unit) * 2) 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: calc(var(--spacing-unit) * 1);
        }
        
        .leader-contact {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: calc(var(--spacing-unit) * 1);
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        
        .leader-phone {
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.2s ease;
        }
        
        .leader-phone:hover {
          color: var(--primary-color);
        }
        
        /* No Results */
        .no-results {
          text-align: center;
          padding: calc(var(--spacing-unit) * 8) calc(var(--spacing-unit) * 4);
        }
        
        .no-results-icon {
          margin-bottom: calc(var(--spacing-unit) * 3);
          color: #D1D5DB;
        }
        
        .no-results h3 {
          font-size: 1.4rem;
          font-weight: 600;
          margin: 0 0 calc(var(--spacing-unit) * 1) 0;
          color: var(--text-primary);
        }
        
        .no-results p {
          font-size: 1rem;
          color: var(--text-secondary);
          margin: 0;
        }
        
        /* Load More Button */
        .load-more-container {
          text-align: center;
          margin-top: calc(var(--spacing-unit) * 8);
        }
        
        .load-more-button {
          background: linear-gradient(135deg, var(--secondary-color), var(--accent-color));
          color: var(--text-primary);
          padding: calc(var(--spacing-unit) * 2.5) calc(var(--spacing-unit) * 6);
          border: none;
          border-radius: 50px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: var(--shadow-medium);
          display: inline-flex;
          align-items: center;
          gap: calc(var(--spacing-unit) * 2);
        }
        
        .load-more-button:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-heavy);
        }
        
        .all-loaded-message {
          text-align: center;
          margin-top: calc(var(--spacing-unit) * 6);
          color: var(--text-secondary);
          font-size: 1rem;
          font-style: italic;
        }
        
        /* Responsive Design */
        @media (min-width: 768px) {
          .hero-header {
            padding: calc(var(--spacing-unit) * 12) calc(var(--spacing-unit) * 6);
          }
          
          .hero-title {
            font-size: 3.2rem;
          }
          
          .hero-graphic {
            display: block;
          }
          
          .section-header {
            flex-direction: row;
            justify-content: space-between;
            align-items: flex-end;
          }
          
          .search-container {
            flex-direction: column;
            align-items: flex-end;
            gap: calc(var(--spacing-unit) * 2);
          }
          
          .search-bar {
            min-width: 300px;
          }
          
          .category-tabs-container {
            display: block;
          }
          
          .filter-toggle {
            display: none;
          }
        }
        
        @media (min-width: 1024px) {
          .hero-content {
            gap: calc(var(--spacing-unit) * 10);
          }
          
          .hero-title {
            font-size: 3.5rem;
          }
          
          .search-container {
            flex-direction: row;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
};

export default LeadersPage;