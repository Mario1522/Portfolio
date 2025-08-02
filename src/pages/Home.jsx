import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="page-enter">
      <section className="hero">
        <div className="container hero-container">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Hassan</span>
          </h1>
          <p className="hero-subtitle">
            Backend Developer Specializing in Laravel & API Development
          </p>
          <p className="hero-description">
            Crafting robust server-side solutions and scalable APIs with a strong foundation in frontend technologies
          </p>
          <div className="hero-cta">
            <Link to="/projects" className="btn">
              View My Work
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 