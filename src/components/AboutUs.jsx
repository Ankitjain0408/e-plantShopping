import React from 'react';

const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="about-us-container">
        <h1 className="about-title">About Paradise Nursery</h1>

        <p>
          Welcome to Paradise Nursery, your premier destination for high-quality houseplants and gardening solutions. 
          We are dedicated to bringing nature into your home and office spaces with carefully selected, healthy, and 
          beautiful plants that enhance your living environment.
        </p>

        <div className="about-section">
          <h3>Our Mission</h3>
          <p>
            At Paradise Nursery, our mission is to make gardening and plant care accessible to everyone. We believe that 
            houseplants are more than just decorations—they are living companions that purify your air, boost mental health, 
            and create a more vibrant living space. We are committed to providing the highest quality plants and exceptional 
            customer service to ensure your complete satisfaction.
          </p>
        </div>

        <div className="about-section">
          <h3>Our Company</h3>
          <p>
            Paradise Nursery is a passionate team of plant enthusiasts, horticulturists, and gardening experts who have been 
            in the plant industry for over a decade. We source our plants from trusted growers and nurseries around the world, 
            ensuring that every plant we offer meets our strict quality standards. Our commitment to excellence means that you 
            receive only the healthiest and most vibrant plants.
          </p>
        </div>

        <div className="about-section">
          <h3>Our Services</h3>
          <p>
            We offer a wide variety of services including:
          </p>
          <ul style={{ marginLeft: '20px', color: '#555' }}>
            <li style={{ marginBottom: '10px' }}>🌿 Curated selection of indoor and outdoor plants</li>
            <li style={{ marginBottom: '10px' }}>📚 Comprehensive plant care guides and tips</li>
            <li style={{ marginBottom: '10px' }}>🚚 Fast and reliable delivery to your doorstep</li>
            <li style={{ marginBottom: '10px' }}>💬 Expert customer support and gardening advice</li>
            <li style={{ marginBottom: '10px' }}>♻️ Eco-friendly packaging and sustainable practices</li>
            <li style={{ marginBottom: '10px' }}>🎁 Special offers and seasonal collections</li>
          </ul>
        </div>

        <div className="about-section">
          <h3>Why Choose Paradise Nursery?</h3>
          <p>
            When you shop with Paradise Nursery, you are choosing:
          </p>
          <ul style={{ marginLeft: '20px', color: '#555' }}>
            <li style={{ marginBottom: '10px' }}>✓ Premium quality plants hand-selected by experts</li>
            <li style={{ marginBottom: '10px' }}>✓ Competitive pricing with frequent promotions</li>
            <li style={{ marginBottom: '10px' }}>✓ 100% satisfaction guarantee on all purchases</li>
            <li style={{ marginBottom: '10px' }}>✓ Free plant care resources and guides</li>
            <li style={{ marginBottom: '10px' }}>✓ Dedicated customer support team</li>
            <li style={{ marginBottom: '10px' }}>✓ Sustainable and eco-friendly practices</li>
          </ul>
        </div>

        <div className="about-section">
          <h3>Contact Us</h3>
          <p>
            Have questions? We would love to hear from you!<br />
            Email: support@paradisenursery.com<br />
            Phone: 1-800-PLANTS-1<br />
            Hours: Monday - Friday, 9 AM - 6 PM EST
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
