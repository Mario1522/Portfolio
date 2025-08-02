import React, { useState, useEffect } from 'react';
import './Projects.css';

// Import project images
import ecommerceImg from '../assets/images/projects/ecommerce.jpeg';
import apiImg from '../assets/images/projects/Api.png';
import dashboardImg from '../assets/images/projects/dashboard.jpg';
import FreshMealImg from '../assets/images/projects/FreshMeal.jpeg';
import PlotlistImg from '../assets/images/projects/Plotlist.png';
import TopicImg from '../assets/images/projects/Topic.png';
import FestavaLiveImg from '../assets/images/projects/FestavaLive.png';
import ShopGridsImg from '../assets/images/projects/ShopGrids.png';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'Ecommerce API',
      description: 'Ecommerce API is a RESTful API built with Laravel 12. It includes features like product management, user authentication, and order processing. The API is designed to be secure and scalable, with a focus on performance and maintainability.',
      image: apiImg,
      category: 'api',
      tags: ['Laravel', 'MySQL', 'Laravel Sanctum', 'Spatie Laravel Permission'],
      docsUrl: 'https://eccomm-api-production.up.railway.app/api/swagger-docs',
      sourceUrl: 'https://github.com/Mario1522/Eccomm-api',
      videoUrl: 'https://youtu.be/pEJlhwJ0eq4?si=w2Tyui16w-TCSjQD',
      isVisible: true,
    },
    {
      id: 2,
      title: 'Bravo Shop (React.js)',
      description: 'A high-performance e-commerce frontend built with React.js, Bootstrap 5, and custom CSS. The site features lazy-loaded components for faster rendering, dynamic dark mode switching, and seamless API integration via Axios—all optimized for responsiveness across devices.',
      image: ecommerceImg,
      category: 'frontend',
      tags: ['React.js', 'CSS', 'Bootstrap 5', 'Axios'],
      demoUrl: 'https://bravo-shop-1.vercel.app',
      sourceUrl: 'https://github.com/Mario1522/bravo-shop-1',
      isVisible: true,
    },
    {
      id: 3,
      title: 'FreshMeal Website(Native)',
      description: 'Pure frontend online store. No frameworks. Clean code. Responsive design. Works on all devices. Fast loading. Easy to connect with backend. Custom shopping cart. Simple and efficient.',
      image: FreshMealImg,
      category: 'frontend',
      tags: ['HTML', 'CSS', 'JavaScript'],
      demoUrl: 'https://mario1522.github.io/Food/',
      sourceUrl: 'https://github.com/Mario1522/Food',
      isVisible: true,
    },
    {
      
      id: 4,  
      title: 'Plotlist(HTML,CSS)',
      description: 'PlotList is a simple and responsive website made using only HTML and CSS. It has no programming or interactive features. The design works well on all screen sizes and focuses only on layout and style.',
      image: PlotlistImg,
      category: 'frontend',
      tags: ['HTML', 'CSS'],
      demoUrl: 'https://mario1522.github.io/my_project-1/',
      sourceUrl: 'https://github.com/Mario1522/my_project-1',
      isVisible: true,
    },
    {
      
      id: 5,  
      title: 'Topic(HTML,CSS)',
      description: 'Topic is a simple and responsive website made using only HTML and CSS. It has no programming or interactive features. The design works well on all screen sizes and focuses only on layout and style.',
      image: TopicImg,
      category: 'frontend',
      tags: ['HTML', 'CSS'],
      demoUrl: 'https://mario1522.github.io/Topic-2/',
      sourceUrl: 'https://github.com/Mario1522/Topic-2',
      isVisible: true,
    },
    {
      
      id: 6,  
      title: 'Festava Live(HTML,CSS)',
      description: 'Festava Live is a simple and responsive website made using only HTML and CSS. It has no programming or interactive features. The design works well on all screen sizes and focuses only on layout and style.',
      image: FestavaLiveImg,
      category: 'frontend',
      tags: ['HTML', 'CSS'],
      demoUrl: 'https://mario1522.github.io/Festava-Live/',
      sourceUrl: 'https://github.com/Mario1522/Festava-Live',
      isVisible: true,
    },
    {
      id: 7,      
      title: 'ShopGrids (Native PHP)',
      description: 'An e-commerce website built with native PHP and MySQL. It includes a dashboard for managing products and users. Main features are: shopping cart, wishlist, and product search.',
      image: ShopGridsImg,
      category: 'backend',
      tags: ['PHP', 'MySQL'],
      videoUrl: 'https://youtu.be/9_Pn9DQGNHg?si=TCv31TQxTDfvYDmg',
      sourceUrl: 'https://github.com/Mario1522/E-commerce-native-',
      isVisible: true,
    },
    {
      id: 8,      
      title: 'Ecommerce (Laravel 12)',
      description: 'An e-commerce website built with Laravel 12. It includes a dashboard for managing products and users. Main features are: shopping cart, wishlist, and product search.',
      image: ShopGridsImg,
      category: 'backend',
      tags: ['Laravel', 'MySQL'],
      videoUrl: 'https://youtu.be/SX2Kjng3sy8?si=qPoJp2LOKnl_6vXb',
      sourceUrl: 'https://github.com/Mario1522/Ecomm-Backend',
      isVisible: true,
    }
  ]);

  useEffect(() => {
    // Add enter class after initial mount
    const timer = setTimeout(() => {
      setProjects(projects.map(project => ({
        ...project,
        isVisible: true
      })));
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (newFilter) => {
    if (newFilter === filter) return;

    // First, mark projects that will be hidden
    setProjects(projects.map(project => ({
      ...project,
      isVisible: false
    })));

    // Then update the filter after exit animation
    setTimeout(() => {
      setFilter(newFilter);
      // Show new projects with staggered animation
      setTimeout(() => {
        setProjects(projects.map(project => ({
          ...project,
          isVisible: newFilter === 'all' || project.category === newFilter
        })));
      }, 50);
    }, 400);
  };

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <div className="page-enter">
      <div className="projects">
        <section className="section projects-header">
          <div className="container">
            <h1 className="section-title">My Projects</h1>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => handleFilterChange('all')}
              >
                All
              </button>
              <button 
                className={`filter-btn ${filter === 'backend' ? 'active' : ''}`}
                onClick={() => handleFilterChange('backend')}
              >
                Backend
              </button>
              <button 
                className={`filter-btn ${filter === 'frontend' ? 'active' : ''}`}
                onClick={() => handleFilterChange('frontend')}
              >
                Frontend
              </button>
              <button 
                className={`filter-btn ${filter === 'api' ? 'active' : ''}`}
                onClick={() => handleFilterChange('api')}
              >
                API
              </button>
            </div>
          </div>
        </section>

        <section className="section projects-grid">
          <div className="container">
            <div className="projects-container">
              {projects.map((project) => (
                <div 
                  key={project.id} 
                  className={`project-card ${project.isVisible ? 'enter' : 'exit'}`}
                  style={{ 
                    display: filter === 'all' || project.category === filter ? 'block' : 'none'
                  }}
                >
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <div className="project-overlay">
                      <div className="project-buttons">
                        {project.category === 'frontend' ? (
                          <>
                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn">
                              Live Demo
                            </a>
                            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                              Source Code
                            </a>
                          </>
                        ) : project.category === 'backend' ? (
                          <>
                            <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="btn">
                              Video Demo
                            </a>
                            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                              Source Code
                            </a>
                          </>
                        ) : project.category === 'api' ? (
                          <>
                            <a href={project.docsUrl} target="_blank" rel="noopener noreferrer" className="btn">
                              API Docs
                            </a>
                            <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="btn">
                              Video Demo
                            </a>
                            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                              Source Code
                            </a>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  <div className="project-info">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Projects; 