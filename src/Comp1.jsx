import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Slider from 'react-slick'; // Import Slider component

// Sample card data - in a real app, this might come from an API
const cardData = [
  {
    id: 'feature-1',
    title: 'Advanced Analytics',
    description: 'Unlock powerful insights with our state-of-the-art analytics platform. Track trends, understand user behavior, and make data-driven decisions.',
    imageUrl: 'https://tse3.mm.bing.net/th?id=OIP.xvQ61nUHemYLYQcQJ762BQHaDk&pid=Api&P=0&h=180',
  },
  {
    id: 'service-alpha',
    title: 'Cloud Solutions',
    description: 'Scalable and secure cloud infrastructure tailored to your needs. Experience seamless integration and high availability for your applications.',
    imageUrl: 'https://tse2.mm.bing.net/th?id=OIP.80LjIoXUvGvRAF6Lh7SDCAHaE6&pid=Api&P=0&h=180',
  },
  {
    id: 'product-x',
    title: 'Innovative Product X',
    description: 'Discover Product X, designed to revolutionize your workflow with its intuitive interface and cutting-edge features. Boost productivity today!',
    imageUrl: 'https://up.yimg.com/ib/th?id=OIP.ux_MN-lHB8dh_ZniVmIXSwHaES&pid=Api&rs=1&c=1&qlt=95&w=174&h=100',
  },
  {
    id: 'support-plus',
    title: 'Premium Support',
    description: 'Get 24/7 access to our dedicated support team. We are here to help you with any questions or issues, ensuring smooth operations.',
    imageUrl: 'https://www.barytech.com/wp-content/uploads/2023/09/technical-support-center-customer-service-internet-business-technology-concept-e1694117280859.jpg',
  },
];

const Comp1 = () => {
  const navigate = useNavigate();

  const handleExploreClick = (cardId) => {
    navigate(`/explore/${cardId}`);
  };

  // Carousel settings
  const carouselSettings = {
    dots: true, // Show dot indicators
    infinite: true, // Loop slides
    speed: 500, // Transition speed
    slidesToShow: 3, // Number of slides to show at once
    slidesToScroll: 1, // Number of slides to scroll at once
    autoplay: true, // Enable autoplay
    autoplaySpeed: 3000, // Autoplay interval
    pauseOnHover: true, // Pause autoplay on hover
    responsive: [ // Responsive settings
      {
        breakpoint: 1024, // For tablets
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600, // For mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Empowering Your Digital Journey</h1>
          <p className="hero-subtitle">
            Discover innovative solutions and expert services designed to elevate your projects and drive success.
          </p>
          <Link to="/Comp2" className="hero-cta-button">Learn More About Us</Link> {/* Assuming Comp2 is About page */}
        </div>
      </section>

      {/* Featured Content / Carousel Section */}
      <section className="featured-section">
        <h2 className="section-title">Explore Our Key Offerings</h2>
        <div className="carousel-container carousel-container-padded">
          <Slider {...carouselSettings}>
          {cardData.map((card) => (
              <div key={card.id} className="carousel-slide-item carousel-slide-padding">
                <div className="card"> {/* Your existing card structure */}
                  <img src={card.imageUrl} alt={card.title} className="card-image" />
                  <div className="card-content">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  <div className="card-actions">
                    <button onClick={() => handleExploreClick(card.id)} className="explore-button">
                      Explore
                    </button>
                  </div>
                </div>
              </div>
          ))}
          </Slider>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us-section">
        <h2 className="section-title">Why Partner With Us?</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon"> {/* Placeholder for an icon */}
              <span role="img" aria-label="Expertise">💡</span>
            </div>
            <h3>Expertise & Innovation</h3>
            <p>Our team consists of industry experts dedicated to delivering innovative and effective solutions tailored to your unique needs.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon"> {/* Placeholder for an icon */}
              <span role="img" aria-label="Customer Support">🤝</span>
            </div>
            <h3>Dedicated Support</h3>
            <p>We pride ourselves on providing exceptional customer support, ensuring you have a seamless experience every step of the way.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon"> {/* Placeholder for an icon */}
              <span role="img" aria-label="Results Driven">📈</span>
            </div>
            <h3>Results-Driven Approach</h3>
            <p>Our solutions are designed to deliver measurable results, helping you achieve your business objectives and grow your platform.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Comp1;
