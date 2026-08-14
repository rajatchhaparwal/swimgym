import './Amenities.css';

const Amenities = () => {
  return (
    <div className="amenities-page section-padding">
      <div className="container">
        <div className="section-header text-center animate-fade-in">
          <h2>World-Class <span className="text-gradient">Amenities</span></h2>
          <p>Everything you need for a complete fitness experience under one roof.</p>
        </div>

        <div className="amenities-container">
          {/* Amenity 1 */}
          <div className="amenity-row">
            <div className="amenity-image animate-slide-in-right delay-100">
               <img src="https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-0npd5f5yph.jpg" alt="Temperature Controlled Pool" className="rounded-image hover-glow" />
            </div>
            <div className="amenity-info glass-panel animate-fade-in delay-200">
              <h3>Temperature Controlled Pool</h3>
              <p>Experience the ultimate luxury of swimming in perfectly balanced water temperatures all year round. Our expansive indoor pool is maintained to the highest hygiene standards, making it perfect for both rigorous training and relaxing dips.</p>
              <ul className="amenity-features">
                <li>Olympic-grade filtration system</li>
                <li>Dedicated lanes for lap swimming</li>
                <li>Professional coaching available</li>
              </ul>
            </div>
          </div>

          {/* Amenity 2 */}
          <div className="amenity-row reverse">
            <div className="amenity-image animate-slide-in-right delay-200">
               <img src="https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-3glu8t5adi.jpg" alt="Fully AC Gym" className="rounded-image hover-glow" />
            </div>
            <div className="amenity-info glass-panel animate-fade-in delay-300">
              <h3>Fully Air-Conditioned Gym</h3>
              <p>Push your limits in our state-of-the-art gymnasium. Equipped with the latest cardiovascular and strength training machines, our AC gym provides a comfortable and motivating environment for your workouts.</p>
              <ul className="amenity-features">
                <li>Modern cardio & strength equipment</li>
                <li>Free weights area</li>
                <li>Certified personal trainers</li>
              </ul>
            </div>
          </div>

          {/* Amenity 3 */}
          <div className="amenity-row">
            <div className="amenity-image animate-slide-in-right delay-300">
               <img src="https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-spxbbvhnci.jpg" alt="Steam & Sauna" className="rounded-image hover-glow" />
            </div>
            <div className="amenity-info glass-panel animate-fade-in delay-400">
              <h3>Steam, Sauna & Sports</h3>
              <p>Recovery is just as important as the workout. Detoxify in our premium steam and sauna rooms. Looking for competitive fun? Try our squash courts or table tennis tables.</p>
              <ul className="amenity-features">
                <li>Luxurious steam & sauna rooms</li>
                <li>Professional squash courts</li>
                <li>Table tennis area</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Amenities;
