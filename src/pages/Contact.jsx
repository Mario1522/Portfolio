import React from 'react';
import './Contact.css';

const Contact = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: 'fab fa-facebook',
      url: 'https://www.facebook.com/share/1Ed5kLfCz2/',
      color: '#1877F2'
    },
    {
      name: 'Instagram',
      icon: 'fab fa-instagram',
      url: 'https://www.instagram.com/king_of_back_end?igsh=MTZ0amZycGNzZ295bQ==',
      color: '#E4405F'
    },
    {
      name: 'LinkedIn',
      icon: 'fab fa-linkedin',
      url: 'https://www.linkedin.com/in/hassan-musa-b47495295',
      color: '#0A66C2'
    },
    {
      name: 'GitHub',
      icon: 'fab fa-github',
      url: 'https://github.com/Mario1522',
      color: '#ffffff'
    },
    {
      name: 'Email',
      icon: 'fas fa-envelope',
      url: 'mailto:hmusa8388@gmail.com',
      color: '#EA4335'
    },
    {
      name: 'WhatsApp',
      icon: 'fab fa-whatsapp',
      url: 'https://wa.me/message/YTI434BFNTY2M1',
      color: '#25D366'
    }
  ];

  return (
    <div className="page-enter">
      <div className="contact">
        <section className="section contact-header">
          <div className="container">
            <h1 className="section-title">Get In Touch</h1>
            <p className="contact-subtitle">
              Connect with me on social media or send me a direct message.
            </p>
          </div>
        </section>

        <section className="section social-links-section">
          <div className="container">
            <div className="social-links-grid">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-item"
                  style={{ '--hover-color': link.color }}
                >
                  <i className={link.icon}></i>
                  <span className="social-link-text">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact; 