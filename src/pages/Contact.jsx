import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Globe } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page-wrapper">
      {/* Title */}
      <section className="contact-header-section section-dark">
        <div className="container grid-12 align-center">
          <div className="contact-header-content-col animate-fade">
            <SectionHeading 
              badge="Get In Touch"
              title="Let's Begin Your Export Journey"
              description="Our program advisors and trade coordinators are always ready to answer your admission queries and match your batch requirements."
              dark={true}
              centered={false}
            />
          </div>
          
          <div className="contact-header-visual-col animate-fade delay-200">
            <div className="contact-mentor-card">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop" 
                alt="Admissions Advisor Representative" 
                className="contact-mentor-img" 
              />
              <div className="contact-mentor-tag">
                <h5>Miss Neha Sharma</h5>
                <p>Lead Trade Counselor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form and Info Grid */}
      <section className="section contact-body-section">
        <div className="container grid-12">
          
          {/* Left: Contact Info */}
          <div className="contact-info-col">
            <SectionHeading 
              badge="Information"
              title="Institute Head Office"
              centered={false}
            />
            
            <p className="contact-intro-text">
              Have questions regarding offline batch starting dates, fees, or remote online schedules? Contact us directly or visit our office.
            </p>

            <div className="contact-details-grid">
              <div className="contact-detail-card">
                <div className="detail-icon"><MapPin size={22} /></div>
                <div className="detail-text">
                  <h4>Our Location</h4>
                  <p>504 - SPACE ODYSSEY, 150 ft. Ring Road, Nr. KKV Hall, Rajkot - 360005, Gujarat, India.</p>
                </div>
              </div>

              <div className="contact-detail-card">
                <div className="detail-icon"><Phone size={22} /></div>
                <div className="detail-text">
                  <h4>Call Us</h4>
                  <p><a href="tel:+919727713491">+91 97277 13491</a></p>
                </div>
              </div>

              <div className="contact-detail-card">
                <div className="detail-icon"><Mail size={22} /></div>
                <div className="detail-text">
                  <h4>Working Emails</h4>
                  <p><a href="mailto:info@skyflowinstitute.com">info@skyflowinstitute.com</a></p>
                  <p><a href="mailto:info@skyflowglobal.com">info@skyflowglobal.com</a></p>
                </div>
              </div>

              <div className="contact-detail-card">
                <div className="detail-icon"><Clock size={22} /></div>
                <div className="detail-text">
                  <h4>Working Hours</h4>
                  <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="google-map-container">
              <iframe
                title="Skyflow Institute Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.6888251268686!2d70.77443187602336!3d22.289758743285702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959ca2483a9a1eb%3A0xaad6580f1c65d642!2sKKV%20Circle%2C%20Rajkot%2C%20Gujarat%20360005!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0, borderRadius: '16px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-col">
            <div className="form-card-wrapper">
              <div className="form-card-header">
                <h3>Luxury Enquiry Form</h3>
                <p>Please enter your correct name, mobile number, and batch selection to request callback.</p>
              </div>
              <ContactForm />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
