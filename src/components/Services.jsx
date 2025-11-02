import React from 'react';
import { BookOpen, Heart, Users, Zap } from 'lucide-react';

const Services = ({ language }) => {
  const content = {
    hindi: {
      title: 'हमारी सेवाएं',
      subtitle: 'समाज की भलाई के लिए हमारे कार्य',
      services: [
        {
          icon: BookOpen,
          title: 'धार्मिक शिक्षा',
          description: 'युवाओं को धार्मिक शिक्षा और संस्कार प्रदान करना'
        },
        {
          icon: Heart,
          title: 'सामाजिक सेवा',
          description: 'गरीबों और जरूरतमंदों की सहायता करना'
        },
        {
          icon: Users,
          title: 'सामुदायिक कार्यक्रम',
          description: 'समुदाय को एकजुट करने वाले कार्यक्रम आयोजित करना'
        },
        {
          icon: Zap,
          title: 'युवा विकास',
          description: 'युवाओं के व्यक्तित्व विकास के लिए कार्यक्रम'
        }
      ]
    },
    english: {
      title: 'Our Services',
      subtitle: 'Our work for the welfare of society',
      services: [
        {
          icon: BookOpen,
          title: 'Religious Education',
          description: 'Providing religious education and values to the youth'
        },
        {
          icon: Heart,
          title: 'Social Service',
          description: 'Helping the poor and needy'
        },
        {
          icon: Users,
          title: 'Community Programs',
          description: 'Organizing programs that unite the community'
        },
        {
          icon: Zap,
          title: 'Youth Development',
          description: 'Programs for personality development of youth'
        }
      ]
    }
  };

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="section-header">
          <h2>{content[language].title}</h2>
          <p>{content[language].subtitle}</p>
        </div>

        <div className="services-grid">
          {content[language].services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <service.icon size={40} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;