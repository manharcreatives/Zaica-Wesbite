import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { AdminPanel, getStoredMenu } from './AdminPanel';

const restaurantInfo = {
  name: 'ZAICA RESTAURANT',
  cuisine: 'South Indian, North Indian, Chinese',
  rating: '4.2',
  address: 'Block No. 1729, Khata No. 917, Panchot Bypass Circle, Mehsana Locality, Mehsana, Gujarat, India',
  address2: 'Near D-Mart Circle, Panchot Bypass Circle, Mehsana 384001',
  phone: '+91 99791 71336'
};

const categories = ['All', 'South Indian', 'North Indian', 'Chinese', 'Beverages'];

function useOnScreen(ref, threshold = 0.1) {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return isIntersecting;
}

function FadeIn({ children, delay = 0 }) {
  const ref = useRef();
  const isVisible = useOnScreen(ref, 0.15);
  return (
    <div
      ref={ref}
      className={`fade-in ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Navbar({ theme, toggleTheme, onAdminClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">ZAICA</div>
        <div className={`menu-icon ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#menu" onClick={closeMenu}>Menu</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
          <li><a href="#reservation" className="reservation-btn" onClick={closeMenu}>Reservation</a></li>
          <li>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </li>
          <li>
            <button className="admin-link" onClick={() => { closeMenu(); onAdminClick(); }} aria-label="Admin Panel">
              ⚙️ Admin
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <span className="hero-overline">Welcome to</span>
        <h1>ZAICA</h1>
        <p className="hero-subtitle">A refined dining experience of South Indian, North Indian & Chinese cuisine</p>
        <a href="#menu" className="hero-btn">Discover Menu</a>
      </div>
    </section>
  );
}

function Menu({ menuItems }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? menuItems.filter(item => item.available)
    : menuItems.filter(item => item.category === activeCategory && item.available);

  return (
    <section id="menu" className="menu-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <p className="section-overline">Culinary Excellence</p>
            <h2 className="section-title">Our Menu</h2>
          </div>
        </FadeIn>
        <FadeIn delay={100}>
          <div className="menu-tabs">
            {categories.map(category => (
              <button
                key={category}
                className={`tab-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </FadeIn>
        <div className="menu-grid">
          {filteredItems.map((item, index) => (
            <FadeIn key={item.id} delay={index * 80}>
              <div className="menu-item">
                <div className="menu-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="menu-info">
                  <h3>{item.name}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <FadeIn>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=700&h=600&fit=crop" alt="Restaurant Interior" loading="lazy" />
          </div>
        </FadeIn>
        <FadeIn delay={150}>
          <div className="about-content">
            <p className="section-overline">Our Story</p>
            <h2 className="section-title">About Us</h2>
            <p>
              Welcome to {restaurantInfo.name}, where we serve authentic Indian and Chinese cuisines. 
              Our restaurant offers a perfect blend of traditional flavors with modern culinary techniques.
            </p>
            <p>
              Specializing in South Indian, North Indian, and Chinese dishes, we take pride in using 
              fresh ingredients and authentic recipes passed down through generations.
            </p>
            <div className="rating">
              <span className="stars">★★★★</span>
              <span className="rating-text">{restaurantInfo.rating}/5 Dining Rating</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Hours() {
  return (
    <section className="hours-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <p className="section-overline">Plan Your Visit</p>
            <h2 className="section-title">Opening Hours</h2>
          </div>
        </FadeIn>
        <div className="hours-grid">
          <FadeIn delay={100}>
            <div className="hours-card">
              <h3>Monday — Thursday</h3>
              <p>7:00 AM — 11:00 PM</p>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="hours-card">
              <h3>Friday — Sunday</h3>
              <p>7:00 AM — 12:00 AM</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <p className="section-overline">Get In Touch</p>
            <h2 className="section-title">Contact Us</h2>
          </div>
        </FadeIn>
        <div className="contact-grid">
          <FadeIn>
            <div className="contact-info">
              <div className="contact-item">
                <h3>ADDRESS</h3>
                <div className="contact-ornament"></div>
                <p>{restaurantInfo.address}</p>
                <p>{restaurantInfo.address2}</p>
              </div>
              <div className="contact-item">
                <h3>PHONE</h3>
                <div className="contact-ornament"></div>
                <p>{restaurantInfo.phone}</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
                <textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                ></textarea>
                <button type="submit" className="submit-btn">Send Message</button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Reservation() {
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', time: '', guests: '2' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Table reservation request submitted! We will confirm shortly.');
    setFormData({ name: '', phone: '', date: '', time: '', guests: '2' });
  };

  return (
    <section id="reservation" className="reservation-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <p className="section-overline">Join Us</p>
            <h2 className="section-title">Reserve A Table</h2>
          </div>
        </FadeIn>
        <FadeIn delay={100}>
          <form className="reservation-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              required
            />
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({...formData, time: e.target.value})}
              required
            />
            <select value={formData.guests} onChange={(e) => setFormData({...formData, guests: e.target.value})}>
              {[1,2,3,4,5,6,7,8,9,10].map(n => (
                <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
              ))}
            </select>
            <button type="submit" className="reserve-btn">Book Now</button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <FadeIn>
        <div className="footer-logo">ZAICA</div>
      </FadeIn>
      <FadeIn delay={100}>
        <div className="footer-divider"></div>
      </FadeIn>
      <FadeIn delay={150}>
        <p className="footer-tagline">{restaurantInfo.cuisine}</p>
      </FadeIn>
      <FadeIn delay={200}>
        <div className="social-links">
          <a href="#" className="social-icon" aria-label="Facebook">Fb</a>
          <a href="#" className="social-icon" aria-label="Instagram">Ig</a>
          <a href="#" className="social-icon" aria-label="Twitter">X</a>
        </div>
      </FadeIn>
      <FadeIn delay={300}>
        <p className="copyright">© 2024 ZAICA RESTAURANT. All rights reserved.</p>
      </FadeIn>
    </footer>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');
  const [menuItems, setMenuItems] = useState(() => getStoredMenu());
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const storedMenu = getStoredMenu();
    setMenuItems(storedMenu);
  }, [showAdmin]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  if (showAdmin) {
    return <AdminPanel onLogout={() => setShowAdmin(false)} />;
  }

  return (
    <div className="App">
      <Navbar theme={theme} toggleTheme={toggleTheme} onAdminClick={() => setShowAdmin(true)} />
      <Hero />
      <Menu menuItems={menuItems} />
      <About />
      <Hours />
      <Contact />
      <Reservation />
      <Footer />
    </div>
  );
}

export default App;
