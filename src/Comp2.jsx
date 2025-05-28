import React from 'react'
import { Link } from 'react-router-dom';
import './App.css'

const Comp2 = () => {
  return (
    <div className="about-page-container">
      <header className="about-header">
        <h1>About Our Platform</h1>
        <p className="tagline">Innovating the future, one solution at a time.</p>
      </header>

      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to empower individuals and businesses by providing cutting-edge solutions
          that simplify complexities and drive growth. We believe in the power of technology
          to transform industries and create a better tomorrow.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Story</h2>
        <p>
          Founded in [Year], Our Platform started with a vision to bridge the gap between
          potential and achievement. From humble beginnings, we've grown into a dynamic
          organization, constantly pushing the boundaries of innovation. Our journey has been
          fueled by a passion for excellence and a commitment to our users.
        </p>
        <p>
          We've faced challenges, celebrated milestones, and learned invaluable lessons along the way.
          Each step has reinforced our dedication to creating products and services that
          not only meet but exceed expectations.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Values</h2>
        <ul>
          <li><strong>Innovation:</strong> We constantly seek new and better ways to solve problems.</li>
          <li><strong>Customer-Centricity:</strong> Our users are at the heart of everything we do.</li>
          <li><strong>Integrity:</strong> We operate with transparency and uphold the highest ethical standards.</li>
          <li><strong>Collaboration:</strong> We believe in the power of teamwork and open communication.</li>
          <li><strong>Excellence:</strong> We strive for the highest quality in our products and services.</li>
        </ul>
      </section>

      <section className="about-cta">
        <p>Ready to learn more or have questions?</p>
        <Link to="/Comp3" className="cta-button">Contact Us</Link> {/* Assuming Comp3 is Contact Us */}
      </section>
    </div>
  )
}

export default Comp2;
