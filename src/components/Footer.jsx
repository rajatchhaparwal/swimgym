import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand animate-fade-in">
          <h2><span className="text-gradient">SWIM</span> GYM</h2>
          <p className="footer-tagline">Elevate your fitness journey at Dewas's premium fitness destination.</p>
          <div className="social-links">
            <a href="https://www.instagram.com/swimgymm/?hl=en" target="_blank" rel="noopener noreferrer" className="hover-scale">
              Insta
            </a>
            <a href="#" className="hover-scale">
              FB
            </a>
          </div>
        </div>

        <div className="footer-links animate-fade-in delay-200">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/amenities">Amenities</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/enquiry">Enquiry</Link></li>
          </ul>
        </div>

        <div className="footer-contact animate-fade-in delay-400">
          <h3>Contact Us</h3>
          <ul>
            <li>
              <MapPin size={18} />
              <span>Plot 452, Gomti Nagar, Dewas, Madhya Pradesh 455001</span>
            </li>
            <li>
              <Phone size={18} />
              <span>+91 99997 27272</span> {/* Example placeholder */}
            </li>
            <li>
              <Mail size={18} />
              <span>info@swimgymdewas.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Swim Gym - The Fitness Club. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
