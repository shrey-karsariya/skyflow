import React from 'react';
import SectionHeading from '../components/SectionHeading';
import './Legal.css';

const PrivacyPolicy = () => {
  return (
    <div className="legal-page-wrapper">
      <section className="legal-header-section section-dark">
        <div className="container animate-fade">
          <SectionHeading 
            badge="Privacy Policy"
            title="Your Privacy is Safely Protected"
            description="Last Updated: July 10, 2026. This policy outlines how Skyflow Institute handles and protects your student and registration information."
            dark={true}
          />
        </div>
      </section>

      <section className="section legal-body-section">
        <div className="container legal-content">
          <h3>1. Information We Collect</h3>
          <p>We collect personal information that you voluntarily provide to us when you register on our website, fill out enquiry forms, request callbacks, or subscribe to newsletters. This information includes your full name, mobile number, email address, city, and course interests.</p>

          <h3>2. How We Use Your Information</h3>
          <p>We use the collected details to process program registrations, provide expert trade counselling callbacks, send details on batch timings/fees, and notify you about new batches and policy updates.</p>

          <h3>3. Data Sharing & Security</h3>
          <p>Your details are stored securely. We do not sell, rent, or lease our student rosters or registration lists to third-party databases. Sourcing worksheets and product case study details remain private to you and your trade mentors.</p>

          <h3>4. Cookies & Web Tools</h3>
          <p>Our website utilizes standard cookies to optimize page loads, analyze visitor flow via Google Analytics, and track conversion rates on WhatsApp click calls.</p>

          <h3>5. Contact Us</h3>
          <p>If you have any questions regarding this Privacy Policy, you may contact us at: <a href="mailto:info@skyflowinstitute.com">info@skyflowinstitute.com</a>.</p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
