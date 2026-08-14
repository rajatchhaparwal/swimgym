import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg" style={{ backgroundImage: "url('/hero_bg.png')" }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title">
            <span className="animate-slide-up">Dive into</span> <br/>
            <span className="text-gradient animate-shine delay-100">Excellence</span>
          </h1>
          <p className="hero-subtitle animate-fade-in delay-200">
            Dewas's most premium temperature-controlled pool and fitness center. 
            Achieve your goals with our state-of-art facilities.
          </p>
          <div className="hero-actions animate-fade-in delay-400">
            <Link to="/enquiry" className="btn-primary">
              Start Your Journey <ArrowRight size={20} />
            </Link>
            <Link to="/amenities" className="btn-secondary">
              Explore Facilities
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights-section section-padding">
        <div className="container">
          <div className="section-header text-center animate-fade-in">
            <h2>Why Choose <span className="text-gradient">Swim Gym?</span></h2>
            <p>Experience fitness like never before with our premium amenities.</p>
          </div>

          <div className="highlights-grid">
            <div className="highlight-card glass-panel hover-scale animate-slide-in-right delay-100">
              <div className="highlight-icon">🏊‍♂️</div>
              <h3>Temperature Controlled Pool</h3>
              <p>Enjoy swimming year-round in our clean, perfect-temperature indoor pool.</p>
            </div>
            
            <div className="highlight-card glass-panel hover-scale animate-slide-in-right delay-200">
              <div className="highlight-icon">🏋️‍♂️</div>
              <h3>Fully AC Gym</h3>
              <p>Top-of-the-line equipment in a spacious, air-conditioned environment.</p>
            </div>
            
            <div className="highlight-card glass-panel hover-scale animate-slide-in-right delay-300">
              <div className="highlight-icon">🧖‍♀️</div>
              <h3>Steam & Sauna</h3>
              <p>Relax and recover post-workout with our luxurious steam and sauna rooms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick About / CTA */}
      <section className="about-cta section-padding">
        <div className="container">
          <div className="about-content glass-panel animate-fade-in">
            <div className="about-text">
              <h2>Join the <span className="text-gradient">Elite Fitness</span> Community</h2>
              <ul className="benefits-list">
                <li><CheckCircle2 className="benefit-icon" /> Certified Trainers & Coaches</li>
                <li><CheckCircle2 className="benefit-icon" /> Squash Courts & Table Tennis</li>
                <li><CheckCircle2 className="benefit-icon" /> Safe & Hygienic Environment</li>
              </ul>
              <Link to="/enquiry" className="btn-primary mt-30">Get Membership Details</Link>
            </div>
            <div className="about-image">
               <img src="https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-hmyq6s698a.jpg" alt="Gym Facilities" className="rounded-image hover-glow" />
            </div>
          </div>
        </div>
      </section>
      {/* Reviews / Testimonials Section */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <div className="section-header text-center animate-fade-in">
            <h2>What Our <span className="text-gradient">Members Say</span></h2>
            <p>Rated 4.6/5 based on 67+ Customer Reviews on JustDial.</p>
          </div>
          
          <div className="testimonials-grid">
            <div className="testimonial-card glass-panel hover-scale animate-slide-in-right delay-100">
              <div className="stars">★★★★★</div>
              <p className="review-text">"Amazing facilities! The temperature-controlled pool is perfectly maintained and the gym equipment is top-notch."</p>
              <h4 className="reviewer-name">- Aaditya Bhootra</h4>
            </div>
            
            <div className="testimonial-card glass-panel hover-scale animate-slide-in-right delay-200">
              <div className="stars">★★★★★</div>
              <p className="review-text">"Best fitness club in Dewas. The trainers are very helpful and the steam/sauna rooms are a great addition for recovery."</p>
              <h4 className="reviewer-name">- Priya S.</h4>
            </div>
            
            <div className="testimonial-card glass-panel hover-scale animate-slide-in-right delay-300">
              <div className="stars">★★★★☆</div>
              <p className="review-text">"Great hygiene, spacious AC gym, and friendly staff. Highly recommend joining for swimming coaching."</p>
              <h4 className="reviewer-name">- Rahul M.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram CTA Section */}
      <section className="instagram-cta section-padding">
        <div className="container text-center">
          <div className="instagram-box glass-panel animate-fade-in">
            <h2>Follow Us on <span className="text-gradient">Instagram</span></h2>
            <p>Stay updated with our latest offers, fitness tips, and community events!</p>
            <a href="https://www.instagram.com/swimgymm/?hl=en" target="_blank" rel="noopener noreferrer" className="btn-primary mt-30">
              @swimgymm
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
