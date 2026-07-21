import React, { useState } from 'react';
import './App.css';

// This is our data array holding all your business projects/services
const PROJECT_DATA = [
  { id: 1, category: 'web', title: 'E-Commerce Web App', desc: 'A fast, responsive React online storefront.' },
  { id: 2, category: 'design', title: 'Corporate Flyer Design', desc: 'High-end branding flyer made in Photoshop.' },
  { id: 3, category: 'electronics', title: 'Smart CCTV Installation', desc: 'Security cameras and hardware routing configuration.' },
  { id: 4, category: 'web', title: 'Business Landing Page', desc: 'Modern single-page website for local enterprises.' },
  { id: 5, category: 'design', title: 'Social Media Product Banners', desc: 'Stunning marketing graphics optimized for Instagram/Facebook.' },
  { id: 6, category: 'electronics', title: 'Inverter & Power System Setup', desc: 'Solar backup system deployment and inverter pairing.' }
];

function App() {
  // This state tracking variable remembers which filter category is selected
  const [activeFilter, setActiveFilter] = useState('all');

  // Filter logic: if 'all', show everything. Otherwise, match the category.
  const filteredProjects = activeFilter === 'all' 
    ? PROJECT_DATA 
    : PROJECT_DATA.filter(proj => proj.category === activeFilter);

  return (
    <div className="app-container">
      {/* Header / Navigation */}
      <header className="navbar">
        <div className="logo">GOARSON SP</div>
        <nav>
          <ul className="nav-links">
            <li><a href="#portfolio">Our Work</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>GOARSON VENTURES</h1>
        <h2>Innovative Tech & Creative Agency Platform</h2>
        <p>We bridge the gap between custom software development, creative graphic assets, and technical electronics engineering.</p>
        <a href="#contact" className="cta-btn">Get In Touch</a>
      </section>

      {/* Dynamic Portfolio Section */}
      <section id="portfolio" className="portfolio-section">
        <h2>Our Dynamic Portfolio</h2>
        <p className="section-subtitle">Filter through our services and recent projects live</p>
        
        {/* Filter Buttons */}
        <div className="filter-buttons">
          <button className={activeFilter === 'all' ? 'active' : ''} onClick={() => setActiveFilter('all')}>All Projects</button>
          <button className={activeFilter === 'web' ? 'active' : ''} onClick={() => setActiveFilter('web')}>Web Dev</button>
          <button className={activeFilter === 'design' ? 'active' : ''} onClick={() => setActiveFilter('design')}>Graphic Design</button>
          <button className={activeFilter === 'electronics' ? 'active' : ''} onClick={() => setActiveFilter('electronics')}>Electronics</button>
        </div>

        {/* Dynamic Project Grid */}
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-tag">{project.category.toUpperCase()}</div>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Hub */}
      <section id="contact" className="contact-section">
        <h2>Let's Partner Up</h2>
        <p>Have a project in mind or need tech solutions? Send us a message.</p>
        
        {/* HERE IS YOUR UPDATED WHATSAPP BUTTON */}
        <button 
          className="whatsapp-btn" 
          onClick={() => {
            const phoneNumber = "2349049329665"; 
            const message = encodeURIComponent("Hello GOARSON VENTURES, I am interested in your tech/design services!");
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
          }}
        >
          Message on WhatsApp
        </button>

      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 GOARSON SP. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;