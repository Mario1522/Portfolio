import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { 
      category: 'Backend Development', 
      items: ['Laravel', 'PHP', 'MySQL', 'RESTful APIs', 'API Security', 'Database Design'] 
    },
    { 
      category: 'Development Tools', 
      items: ['Git', 'Postman', 'Xampp', 'VS Code', 'Cursor', 'Vercel'] 
    },
    { 
      category: 'Frontend Experience', 
      items: ['React', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery'] 
    },
  ];

  return (
    <div className="page-enter">
      <div className="about">
        <section className="section about-header">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1 className="section-title">About Me</h1>
            </div>
            <div className="about-content">
              <div className="about-text">
                <p>
                  I'm a dedicated Backend Developer with a strong focus on building robust, 
                  scalable server-side solutions. My expertise lies in Laravel development, 
                  API architecture, and database design. I take pride in creating secure, 
                  efficient backend systems that power modern web applications.
                </p>
                <p>
                  With a solid foundation in PHP and MySQL, I specialize in developing 
                  RESTful APIs and implementing complex business logic. My experience includes 
                  designing database schemas, optimizing queries, and implementing authentication 
                  systems. While my primary focus is backend development, I also maintain 
                  proficiency in frontend technologies to ensure seamless integration between 
                  client and server components.
                </p>
                <p>
                  I'm passionate about writing clean, maintainable code and following best 
                  practices in software development. When I'm not coding, I'm exploring new 
                  backend technologies and staying updated with the latest trends in API 
                  development and server-side architecture.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills">
          <div className="container">
            <h2 className="section-title">Skills & Expertise</h2>
            <div className="skills-grid">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category} className="skill-category">
                  <h3>{skillGroup.category}</h3>
                  <ul className="skill-list">
                    {skillGroup.items.map((item) => (
                      <li key={item} className="skill-item">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About; 