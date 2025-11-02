import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, ArrowRight, Newspaper, Eye } from 'lucide-react';

const events = [
  {
    id: 1,
    title: "धर्म रक्षा महासभा",
    date: "2025-02-15",
    time: "10:00 AM",
    location: "शिवाजी पार्क, मुंबई",
    description: "धर्म और संस्कृति की रक्षा के लिए विशाल सभा का आयोजन। सभी समुदायिक सदस्यों का स्वागत है।",
    attendees: 5000,
    image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    status: "upcoming"
  },
  {
    id: 2,
    title: "युवा शक्ति सम्मेलन",
    date: "2025-02-28",
    time: "9:00 AM",
    location: "पुणे विश्वविद्यालय, पुणे",
    description: "युवाओं के लिए विशेष प्रेरणा सम्मेलन। करियर गाइडेंस और व्यक्तित्व विकास पर चर्चा।",
    attendees: 2000,
    image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    status: "upcoming"
  },
  {
    id: 3,
    title: "सामुदायिक सेवा दिवस",
    date: "2025-01-26",
    time: "8:00 AM",
    location: "नागपुर शहर",
    description: "गणतंत्र दिवस के अवसर पर सफाई अभियान और वृक्षारोपण कार्यक्रम।",
    attendees: 1500,
    image: "https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    status: "completed"
  }
];

const news = [
  {
    id: 1,
    title: "परशुराम सेना द्वारा 1000 परिवारों को राशन वितरण",
    excerpt: "कोविड-19 के बाद आर्थिक संकट से जूझ रहे परिवारों की सहायता के लिए बड़ा अभियान।",
    date: "2025-01-20",
    author: "संगठन प्रमुख",
    views: 15420,
    image: "https://images.pexels.com/photos/6995247/pexels-photo-6995247.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    category: "सामाजिक सेवा"
  },
  {
    id: 2,
    title: "शिक्षा सहायता योजना का शुभारंभ",
    excerpt: "गरीब बच्चों के लिए निःशुल्क शिक्षा और पुस्तक वितरण कार्यक्रम की शुरुआत।",
    date: "2025-01-18",
    author: "शिक्षा विभाग",
    views: 8750,
    image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    category: "शिक्षा"
  },
  {
    id: 3,
    title: "महिला सुरक्षा जागरूकता अभियान",
    excerpt: "महिलाओं की सुरक्षा और सम्मान के लिए राज्यव्यापी जागरूकता कार्यक्रम।",
    date: "2025-01-15",
    author: "महिला सुरक्षा प्रकोष्ठ",
    views: 12300,
    image: "https://images.pexels.com/photos/5699456/pexels-photo-5699456.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    category: "सुरक्षा"
  },
  {
    id: 4,
    title: "पर्यावरण संरक्षण मेगा ड्राइव",
    excerpt: "10,000 पेड़ लगाने का लक्ष्य रखकर शुरू किया गया पर्यावरण संरक्षण अभियान।",
    date: "2025-01-12",
    author: "पर्यावरण समिति",
    views: 9850,
    image: "https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop",
    category: "पर्यावरण"
  }
];

const EventsNewsSection = () => {
  const [activeTab, setActiveTab] = useState('events');

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('hi-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    return status === 'upcoming' ? 'आगामी' : 'संपन्न';
  };

  const getCategoryColor = (category) => {
    const colors = {
      'सामाजिक सेवा': '#22C55E',
      'शिक्षा': '#3B82F6',
      'सुरक्षा': '#EF4444',
      'पर्यावरण': '#10B981'
    };
    return colors[category] || '#6B7280';
  };

  return (
    <>
    <style>{
    `
    /* Events and News Section Styles */
.events-news-section {
  padding: 80px 0;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%);
  position: relative;
  overflow: hidden;
}

.events-news-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: radial-gradient(circle at 25px 25px, rgba(255, 107, 53, 0.03) 2px, transparent 0);
  background-size: 50px 50px;
  pointer-events: none;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 1;
}

/* Section Header */
.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.header-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #FF6B35 0%, #E8540E 100%);
  border-radius: 50%;
  margin-bottom: 24px;
  color: white;
  box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
  animation: pulse-glow 3s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 15px 40px rgba(255, 107, 53, 0.4);
  }
}

.section-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 16px;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

.title-gradient {
  background: linear-gradient(135deg, #FF6B35 0%, #E8540E 50%, #c2410c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-subtitle {
  font-size: 1.25rem;
  color: #6b7280;
  max-width: 600px;
  margin: 0 auto 32px;
  line-height: 1.6;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

.title-underline {
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #FF6B35 0%, #E8540E 100%);
  margin: 0 auto;
  border-radius: 2px;
}

/* Tab Navigation */
.tab-navigation {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 48px;
  background: white;
  padding: 8px;
  border-radius: 50px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 48px;
}

.tab-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 40px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Noto Sans Devanagari', sans-serif;
  flex: 1;
  justify-content: center;
}

.tab-button:hover {
  color: #FF6B35;
  background: rgba(255, 107, 53, 0.1);
}

.tab-button.active {
  background: linear-gradient(135deg, #FF6B35 0%, #E8540E 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3);
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
  margin-bottom: 60px;
}

/* Event Cards */
.event-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
  transform: translateY(30px);
}

.event-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(255, 107, 53, 0.15);
}

/* News Cards */
.news-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
  transform: translateY(30px);
}

.news-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(59, 130, 246, 0.15);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Card Image */
.card-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.event-card:hover .card-image img,
.news-card:hover .card-image img {
  transform: scale(1.05);
}

.status-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

.status-badge.upcoming {
  background: #22C55E;
  color: white;
}

.status-badge.completed {
  background: #6B7280;
  color: white;
}

.category-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  color: white;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

/* Card Content */
.card-content {
  padding: 24px;
}

.card-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 12px;
  font-family: 'Noto Sans Devanagari', sans-serif;
  line-height: 1.4;
}

.card-description {
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 20px;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

/* Event Details */
.event-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 24px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: #6b7280;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

.detail-item svg {
  color: #FF6B35;
  flex-shrink: 0;
}

/* News Meta */
.news-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.875rem;
  color: #6b7280;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

.meta-item svg {
  color: #3B82F6;
  flex-shrink: 0;
}

.author-info {
  font-size: 0.875rem;
  color: #9ca3af;
  margin-bottom: 20px;
  font-family: 'Noto Sans Devanagari', sans-serif;
  font-style: italic;
}

/* Action Button */
.action-button {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #FF6B35 0%, #E8540E 100%);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 50px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Noto Sans Devanagari', sans-serif;
  width: 100%;
  justify-content: center;
}

.action-button:hover {
  background: linear-gradient(135deg, #E8540E 0%, #c2410c 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 107, 53, 0.3);
}

.action-button:active {
  transform: translateY(0);
}

/* Call to Action */
.cta-section {
  text-align: center;
}

.cta-card {
  background: linear-gradient(135deg, #FF6B35 0%, #E8540E 100%);
  border-radius: 24px;
  padding: 48px 32px;
  color: white;
  position: relative;
  overflow: hidden;
  max-width: 800px;
  margin: 0 auto;
}

.cta-background {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.cta-content {
  position: relative;
  z-index: 2;
}

.cta-title {
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 16px;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

.cta-subtitle {
  font-size: 1.125rem;
  margin-bottom: 32px;
  opacity: 0.9;
  line-height: 1.6;
  font-family: 'Noto Sans Devanagari', sans-serif;
}

.cta-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-button {
  padding: 16px 32px;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Noto Sans Devanagari', sans-serif;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.cta-button.primary {
  background: white;
  color: #FF6B35;
}

.cta-button.primary:hover {
  background: #f9fafb;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.cta-button.secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.cta-button.secondary:hover {
  background: white;
  color: #FF6B35;
  transform: translateY(-2px) scale(1.05);
}

.cta-button:active {
  transform: translateY(0) scale(1.02);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 24px;
  }
}

@media (max-width: 768px) {
  .events-news-section {
    padding: 60px 0;
  }
  
  .container {
    padding: 0 16px;
  }
  
  .section-title {
    font-size: 2.25rem;
  }
  
  .section-subtitle {
    font-size: 1.125rem;
  }
  
  .tab-navigation {
    max-width: 100%;
    flex-direction: column;
    gap: 4px;
  }
  
  .tab-button {
    flex: none;
    width: 100%;
  }
  
  .content-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .event-details {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  
  .news-meta {
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  
  .cta-title {
    font-size: 1.875rem;
  }
  
  .cta-card {
    padding: 32px 24px;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .cta-button {
    width: 100%;
    max-width: 280px;
  }
}

@media (max-width: 480px) {
  .section-header {
    margin-bottom: 40px;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .card-content {
    padding: 20px;
  }
  
  .card-title {
    font-size: 1.25rem;
  }
  
  .card-description {
    font-size: 0.95rem;
  }
  
  .detail-item,
  .meta-item {
    font-size: 0.8rem;
  }
  
  .cta-title {
    font-size: 1.5rem;
  }
  
  .cta-subtitle {
    font-size: 1rem;
  }
}

/* Animation delays for staggered loading */
.event-card:nth-child(1),
.news-card:nth-child(1) {
  animation-delay: 0s;
}

.event-card:nth-child(2),
.news-card:nth-child(2) {
  animation-delay: 0.1s;
}

.event-card:nth-child(3),
.news-card:nth-child(3) {
  animation-delay: 0.2s;
}

.event-card:nth-child(4),
.news-card:nth-child(4) {
  animation-delay: 0.3s;
}

/* Hover effects for better interactivity */
.event-card .card-title,
.news-card .card-title {
  transition: color 0.3s ease;
}

.event-card:hover .card-title {
  color: #FF6B35;
}

.news-card:hover .card-title {
  color: #3B82F6;
}

/* Focus styles for accessibility */
.tab-button:focus-visible,
.action-button:focus-visible,
.cta-button:focus-visible {
  outline: 2px solid #FF6B35;
  outline-offset: 2px;
}

/* Loading animation */
@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.card-image::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}

.event-card:hover .card-image::after,
.news-card:hover .card-image::after {
  transform: translateX(100%);
}`}</style>
    <section className="events-news-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          {/* <div className="header-icon">
            <Calendar size={32} />
          </div> */}
          <h2 className="section-title">
            <span className="title-gradient">कार्यक्रम और समाचार</span>
          </h2>
          <p className="section-subtitle">
            परशुराम सेना के आगामी कार्यक्रमों और नवीनतम गतिविधियों की जानकारी
          </p>
          <div className="title-underline"></div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button
            className={`tab-button ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            <Calendar size={20} />
            कार्यक्रम
          </button>
          <button
            className={`tab-button ${activeTab === 'news' ? 'active' : ''}`}
            onClick={() => setActiveTab('news')}
          >
            <Newspaper size={20} />
            समाचार
          </button>
        </div>

        {/* Events Section */}
        {activeTab === 'events' && (
          <div className="content-grid">
            {events.map((event, index) => (
              <div
                key={event.id}
                className="event-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-image">
                  <img src={event.image} alt={event.title} />
                  <div className={`status-badge ${event.status}`}>
                    {getStatusBadge(event.status)}
                  </div>
                </div>
                
                <div className="card-content">
                  <h3 className="card-title">{event.title}</h3>
                  <p className="card-description">{event.description}</p>
                  
                  <div className="event-details">
                    <div className="detail-item">
                      <Calendar size={16} />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="detail-item">
                      <Clock size={16} />
                      <span>{event.time}</span>
                    </div>
                    <div className="detail-item">
                      <MapPin size={16} />
                      <span>{event.location}</span>
                    </div>
                    <div className="detail-item">
                      <Users size={16} />
                      <span>{event.attendees.toLocaleString('hi-IN')} सदस्य</span>
                    </div>
                  </div>
                  
                  <button className="action-button">
                    विवरण देखें
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* News Section */}
        {activeTab === 'news' && (
          <div className="content-grid">
            {news.map((article, index) => (
              <div
                key={article.id}
                className="news-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-image">
                  <img src={article.image} alt={article.title} />
                  <div 
                    className="category-badge"
                    style={{ backgroundColor: getCategoryColor(article.category) }}
                  >
                    {article.category}
                  </div>
                </div>
                
                <div className="card-content">
                  <h3 className="card-title">{article.title}</h3>
                  <p className="card-description">{article.excerpt}</p>
                  
                  <div className="news-meta">
                    <div className="meta-item">
                      <Calendar size={14} />
                      <span>{formatDate(article.date)}</span>
                    </div>
                    <div className="meta-item">
                      <Eye size={14} />
                      <span>{article.views.toLocaleString('hi-IN')} views</span>
                    </div>
                  </div>
                  
                  <div className="author-info">
                    <span>लेखक: {article.author}</span>
                  </div>
                  
                  <button className="action-button">
                    पूरा पढ़ें
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      
      </div>
    </section></>
  );
};

export default EventsNewsSection;