import React, { useState } from 'react';
import Button from './Button';
import './ContactForm.css';

const ContactForm = ({ successMessage = "Thank you! Our trade experts will call you back super soon." }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    mode: 'offline',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    
    // Simulate API submission
    setTimeout(() => {
      setStatus('success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        city: '',
        mode: 'offline',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="contact-form-container">
      {status === 'success' ? (
        <div className="form-success-card animate-fade">
          <div className="success-icon-badge">✓</div>
          <h3 className="success-title">Enquiry Submitted!</h3>
          <p className="success-desc">{successMessage}</p>
          <Button variant="secondary" onClick={() => setStatus('idle')}>
            Submit Another Enquiry
          </Button>
        </div>
      ) : (
        <form className="luxury-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                className={`form-input ${errors.name ? 'error' : ''}`}
                value={formData.name}
                onChange={handleChange}
                disabled={status === 'submitting'}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone" className="form-label">Contact Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter 10-digit number"
                className={`form-input ${errors.phone ? 'error' : ''}`}
                value={formData.phone}
                onChange={handleChange}
                disabled={status === 'submitting'}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Working Email (Optional)</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter email address"
                className={`form-input ${errors.email ? 'error' : ''}`}
                value={formData.email}
                onChange={handleChange}
                disabled={status === 'submitting'}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="city" className="form-label">Your Current City</label>
              <input
                type="text"
                id="city"
                name="city"
                placeholder="e.g. Rajkot, Ahmedabad, Jamnagar"
                className="form-input"
                value={formData.city}
                onChange={handleChange}
                disabled={status === 'submitting'}
              />
            </div>

            <div className="form-group col-span-2">
              <label className="form-label">Preferred Training Mode</label>
              <div className="mode-selector-grid">
                <label className={`mode-option ${formData.mode === 'offline' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="mode"
                    value="offline"
                    checked={formData.mode === 'offline'}
                    onChange={handleChange}
                  />
                  <div className="mode-text">
                    <span className="mode-title">Offline Coaching (Rajkot)</span>
                    <span className="mode-info">8 Weeks • 50+ Hours Practical • Port Visit</span>
                  </div>
                </label>
                <label className={`mode-option ${formData.mode === 'online' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="mode"
                    value="online"
                    checked={formData.mode === 'online'}
                    onChange={handleChange}
                  />
                  <div className="mode-text">
                    <span className="mode-title">Online Live Sessions</span>
                    <span className="mode-info">30 Hours Practical • Lifetime Support</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="form-group col-span-2">
              <label htmlFor="message" className="form-label">How can we help you? (Describe your query)</label>
              <textarea
                id="message"
                name="message"
                placeholder="Describe your business goals, product interests, or questions..."
                rows="4"
                className="form-input form-textarea"
                value={formData.message}
                onChange={handleChange}
                disabled={status === 'submitting'}
              />
            </div>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            className="submit-btn"
            disabled={status === 'submitting'}
          >
            {status === 'submitting' ? 'Submitting details...' : 'Submit Details & Apply Now'}
          </Button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
