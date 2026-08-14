import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Enquiry.css';

const Enquiry = () => {
  return (
    <div className="enquiry-page section-padding">
      <div className="container">
        <div className="section-header text-center animate-fade-in">
          <h2>Get in <span className="text-gradient">Touch</span></h2>
          <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>

        <div className="enquiry-content">
          <div className="contact-info glass-panel animate-slide-in-right delay-100">
            <h3>Contact Information</h3>
            <p className="contact-desc">Fill out the form and our team will get back to you within 24 hours.</p>
            
            <ul className="info-list">
              <li>
                <MapPin className="info-icon" />
                <div>
                  <h4>Location</h4>
                  <p>Plot 452, Gomti Nagar, Dewas, Madhya Pradesh 455001</p>
                </div>
              </li>
              <li>
                <Phone className="info-icon" />
                <div>
                  <h4>Phone</h4>
                  <p>+91 99997 27272</p>
                </div>
              </li>
              <li>
                <Mail className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <p>info@swimgymdewas.com</p>
                </div>
              </li>
              <li>
                <Clock className="info-icon" />
                <div>
                  <h4>Working Hours</h4>
                  <p>Monday - Saturday: 06:00 AM - 11:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-form glass-panel animate-fade-in delay-200">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="+91 xxxxx xxxxx" required />
              </div>

              <div className="form-group">
                <label htmlFor="interest">Primary Interest</label>
                <select id="interest" required>
                  <option value="">Select an option</option>
                  <option value="swimming">Swimming Pool</option>
                  <option value="gym">Gymnasium</option>
                  <option value="both">Both (Combo)</option>
                  <option value="other">Other Facilities</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" placeholder="How can we help you?" required></textarea>
              </div>

              <button type="submit" className="btn-primary submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Enquiry;
