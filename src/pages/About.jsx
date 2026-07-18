import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import './About.css';

const About = () => {
  return (
    <div className="about-page-wrapper">
      {/* Page Title */}
      <section className="about-title-section section-dark">
        <div className="container animate-fade">
          <SectionHeading 
            badge="About Us"
            title="Building Global Exporters & Entrepreneurs"
            description="Skyflow Institute is Gujarat's premier learning authority for international business management and custom logistics."
            dark={true}
          />
        </div>
      </section>

      {/* Origin Story */}
      <section className="section origin-story-section">
        <div className="container grid-12">
          <div className="origin-content">
            <SectionHeading 
              badge="Our Roots"
              title="Empowering India's Local Trade Talent"
              centered={false}
            />
            <p className="about-para">
              Established in Rajkot, Gujarat—one of India's most vibrant industrial and manufacturing clusters—<strong>Skyflow Institute</strong> (operating under Skyflow Global Private Limited) was founded to fill a critical gap: the lack of practical, real-world instruction in international trade.
            </p>
            <p className="about-para">
              Most courses teach theoretical terms from textbook slide packs. Skyflow was built differently. We are active exporters ourselves. We understand the daily realities of company registration, finding buyers, calculation of duties, customs stuffing, and securing foreign payments through banks.
            </p>
            <p className="about-para">
              Our mission is simple: to make business minds ready for global commerce, giving our students the structure, systems, and practical tools to succeed without falling victim to costly shipping scams.
            </p>
          </div>

          <div className="origin-visual">
            <div className="magazine-card">
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop" 
                alt="Practical classroom trade learning" 
                className="magazine-img"
              />
              <div className="magazine-caption">
                <h4>Empowerment Through Practice</h4>
                <p>Interactive batches where students register companies live during class.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-alt vision-mission-section">
        <div className="container grid-12">
          
          <div className="vision-mission-cards-col reveal">
            <div className="vision-mission-card">
              <span className="card-badge">🎯 Our Mission</span>
              <h3>To Practicalize Global Trade Education</h3>
              <p>
                To provide step-by-step practical coaching that takes students from basic knowledge to active export transaction execution. We equip entrepreneurs with structured systems to run shipping companies without daily operational chaos.
              </p>
            </div>
            
            <div className="vision-mission-card highlight">
              <span className="card-badge">👁 Our Vision</span>
              <h3>To Lead India's Exporter Network</h3>
              <p>
                To build India's largest community of verified exporters and trade professionals, transforming Rajkot and Gujarat into a central global merchant shipping hub connected to ports worldwide.
              </p>
            </div>
          </div>

          <div className="vision-mission-visual-col reveal delay-200">
            <div className="about-visual-card">
              <img 
                src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=800&auto=format&fit=crop" 
                alt="Container ship loading at a global trade port terminal" 
                className="about-visual-img"
              />
              <div className="visual-card-overlay">
                <h4>Empowering Global Reach</h4>
                <p>Developing verified shipping logistics expertise in our trainees.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="section core-values-section">
        <div className="container">
          <SectionHeading 
            badge="Core Values"
            title="What Governs Our Teaching"
            description="We stand for transparency, real-world execution, and lifetime post-training support."
          />

          <div className="values-grid grid-12">
            <div className="value-item-card">
              <div className="value-num">01</div>
              <h4>Real Trade Expertise</h4>
              <p>All training sessions are led by active exporters, not theoreticians, sharing real-life shipping bills, contracts, and custom events.</p>
            </div>
            
            <div className="value-item-card">
              <div className="value-num">02</div>
              <h4>Hands-On Exposure</h4>
              <p>We prioritize field visits over slides, guiding our students through ICD dry ports, sea terminal gates, and custom cargo stuffings.</p>
            </div>

            <div className="value-item-card">
              <div className="value-num">03</div>
              <h4>Uncompromised Trust</h4>
              <p>We train our students on fraud awareness, cargo losses, and scam prevention to safeguard their hard-earned startup capital.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-dark about-cta-section">
        <div className="container about-cta-container">
          <h2>Have questions about our batch formats?</h2>
          <p>Get in touch with our program coordinator for personalized advisory and counseling.</p>
          <div className="about-cta-actions">
            <Button href="/contact" variant="primary">Contact Us Now</Button>
            <Button href="/courses" variant="outline">View All Modules</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
