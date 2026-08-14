import './Gallery.css';

const Gallery = () => {
  const images = [
    { src: 'https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-hmyq6s698a.jpg', alt: 'Gym Interior' },
    { src: 'https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-07oaxxdc54.jpg', alt: 'Gym Weights' },
    { src: 'https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-spxbbvhnci.jpg', alt: 'Gym Cardio' },
    { src: 'https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-0npd5f5yph.jpg', alt: 'Swimming Pool' },
    { src: 'https://content3.jdmagicbox.com/v2/comp/dewas/e4/9999p7272.7272.250530060529.l9e4/catalogue/swim-gym-the-fitness-club-gomti-nagar-dewas-swimming-classes-3glu8t5adi.jpg', alt: 'Swimming Pool Wide' },
    { src: '/hero_bg.png', alt: 'Luxury Pool View' }
  ];

  return (
    <div className="gallery-page section-padding">
      <div className="container">
        <div className="section-header text-center animate-fade-in">
          <h2>Our <span className="text-gradient">Gallery</span></h2>
          <p>Take a visual tour of Swim Gym's premium facilities.</p>
        </div>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <div 
              key={index} 
              className={`gallery-item animate-fade-in delay-${(index % 5) * 100}`}
            >
              <div className="gallery-image-wrapper">
                <img src={image.src} alt={image.alt} className="gallery-image" />
                <div className="gallery-overlay">
                  <span>{image.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
