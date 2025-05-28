import React, { useState } from 'react';
import './App.css'; // Assuming your styles are in App.css

const Comp3 = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitted(false);

    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError('Please fill in all fields.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Simulate form submission
    console.log('Form data submitted:', formData);
    // In a real application, you would send this data to a backend API
    // For example: axios.post('/api/contact', formData)
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' }); // Clear form
    setTimeout(() => setIsSubmitted(false), 5000); // Hide success message after 5 seconds
  };

  return (
    <div className="contact-page-container">
      <header className="contact-header">
        <h1>Get in Touch</h1>
        <p>We'd love to hear from you! Please fill out the form below or reach out to us directly.</p>
      </header>

      <div className="contact-content-wrapper">
        <section className="contact-form-section">
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" value={formData.message} onChange={handleChange} required></textarea>
            </div>
            {error && <p className="error-message">{error}</p>}
            {isSubmitted && <p className="success-message">Thank you for your message! We'll get back to you soon.</p>}
            <button type="submit" className="submit-button">Send Message</button>
          </form>
        </section>

        <section className="contact-details-section">
          <h2>Contact Information</h2>
          <p><strong>Email:</strong> <a href="mailto:info@ourplatform.com">info@ourplatform.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:+1234567890">+1 (234) 567-890</a> (Placeholder)</p>
          <p><strong>Address:</strong></p>
          <p>123 Innovation Drive<br />Tech City, TX 75001<br />United States</p>
          {/* You could embed a Google Map here if desired */}
          {/* <div className="map-placeholder">Map Placeholder</div> */}
        </section>
      </div>
    </div>
  );
};

export default Comp3;
