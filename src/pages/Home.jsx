import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, GraduationCap, Globe, Users, ArrowRight, BookOpen, Clock, HeartHandshake } from 'lucide-react';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import BentoCard from '../components/BentoCard';
import CourseCard from '../components/CourseCard';
import Timeline from '../components/Timeline';
import Testimonials from '../components/Testimonials';
import GalleryGrid from '../components/GalleryGrid';
import Accordion from '../components/Accordion';
import ContactForm from '../components/ContactForm';
import './Home.css';
import heroVideo from '../assets/hero video/port hero video.mp4';
import ceoPhoto from '../assets/ceo_photo.png';

// IntersectionObserver-based Animated Counter Component
const AnimatedCounter = ({ target, duration = 1800, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const end = parseFloat(target);
          if (isNaN(end)) {
            setCount(target);
            return;
          }
          const totalSteps = 45;
          const increment = end / totalSteps;
          const stepTime = duration / totalSteps;
          
          let currentStep = 0;
          const timer = setInterval(() => {
            currentStep++;
            if (currentStep >= totalSteps) {
              setCount(target);
              clearInterval(timer);
            } else {
              const currentVal = Math.round(increment * currentStep * 10) / 10;
              setCount(currentVal);
            }
          }, stepTime);
          
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (observer && elementRef.current) {
        observer.disconnect();
      }
    };
  }, [target, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
};

const Home = () => {
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);

  const handleEnquireClick = () => {
    setShowEnquiryModal(true);
  };

  const faqItems = [
    { title: 'Who is eligible to join the Import-Export Course?', content: 'Anyone with a basic understanding of business, including students, entrepreneurs, manufacturers, and working professionals looking to trade internationally, is eligible. No prior export-import experience is required.' },
    { title: 'What is the duration and timing of the batches?', content: 'Our offline coaching batch in Rajkot runs for 8 weeks (9 hours per week) with flexible slots. Our online coaching is a 30-hour practical program that supports self-paced or live formats with lifetime mentorship support.' },
    { title: 'Do you provide practical training or just theory?', content: 'We focus entirely on practical training. Our students get 50+ hours of hands-on program experience including company registration, product selection, live buyer communication mockups, document practice, and port/customs house visits.' },
    { title: 'Will I get assistance in finding international buyers?', content: 'Yes! We cover buyers selection in-depth. You will learn offline, online, and trade agent sourcing, how to use digital marketing (email, social networks, B2B portals) and keywords to discover verified buyers.' },
    { title: 'What kind of support do you provide after the course?', content: 'We provide lifetime support. If you face any issues with customs clearance, shipping documentation, letters of credit, banking processes, or buyer negotiations in the future, our trade experts are always available to assist.' }
  ];

  const courseList = [
    {
      title: 'Global Market Coaching Program (Offline)',
      mode: 'Offline Classroom',
      duration: '8-Week Comprehensive',
      hours: '50+ Practical Hours',
      targetAudience: 'Entrepreneurs, Manufacturers, Students, and Rajkot Business Owners.',
      highlights: [
        'Learn from Active, Real Exporters',
        'Face-to-Face Product & Market Selection',
        'Mundra Port & Customs House Field Visit',
        'Company Setup & EPC Sourcing Guidance',
        'Live Client Communication & Call Mockups'
      ],
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop',
      link: '/courses'
    },
    {
      title: 'Advanced Global Trade Program (Online)',
      mode: 'Online Interactive',
      duration: '30-Hour Practical Course',
      hours: '30 Hours Online Lectures',
      targetAudience: 'Working Professionals, International Traders, & Aspiring Exporters nationwide.',
      highlights: [
        'Live Interactive Webinars & Q&As',
        'To-the-point & Practical-oriented Knowledge',
        'Complete Digital Marketing & SEO Sourcing',
        'Step-by-step Duty Calculation & Forex Study',
        'Lifetime Trade Mentorship Support'
      ],
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
      link: '/courses'
    }
  ];

  return (
    <div className="homepage-wrapper">
      {/* HERO SECTION */}
      <section className="hero-section">
        {/* Background Video */}
        <video className="hero-video-bg" autoPlay loop muted playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>
        {/* Semi-transparent Overlay */}
        <div className="hero-video-overlay"></div>

        <div className="container hero-container grid-12">
          {/* Left Hero */}
          <div className="hero-left-content animate-slide-up">
            <h1 className="hero-title reveal">
              Welcome to the <br />
              <span className="text-highlight-blue">Skyflow Institute</span>
            </h1>
            <p className="hero-description reveal delay-100">
              Rajkot's premier practical coaching institute. Learn global trade, import-export strategies, and scale your business internationally with hands-on mentoring.
            </p>
            <div className="hero-actions reveal delay-200">
              <Button onClick={handleEnquireClick} variant="primary">Apply Now</Button>
              <Button href="/courses" variant="outline">Explore Modules</Button>
            </div>
            
            <div className="hero-trust-indicators reveal delay-300">
              <div className="google-trust-badge">
                <span className="google-stars">★★★★★</span>
                <span className="google-rating-text"><strong>4.9/5 Rating</strong> on Google</span>
              </div>
              <div className="divider-vertical"></div>
              <div className="trust-stats-micro">
                <strong><AnimatedCounter target={1000} suffix="+" /></strong> Trained
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* TRUST BAR */}
      <section className="trust-bar-section reveal">
        <div className="container">
          <div className="trust-bar-card glass">
            <div className="trust-metric">
              <span className="metric-number"><AnimatedCounter target={8} suffix="+" /></span>
              <span className="metric-label">Years Experience</span>
            </div>
            <div className="trust-metric">
              <span className="metric-number"><AnimatedCounter target={1000} suffix="+" /></span>
              <span className="metric-label">Students Trained</span>
            </div>
            <div className="trust-metric">
              <span className="metric-number"><AnimatedCounter target={14} suffix="+" /></span>
              <span className="metric-label">Practical Modules</span>
            </div>
            <div className="trust-metric">
              <span className="metric-number"><AnimatedCounter target={100} suffix="%" /></span>
              <span className="metric-label">Practical Sourcing</span>
            </div>
            <div className="trust-metric">
              <span className="metric-number"><AnimatedCounter target={4.9} suffix="★" /></span>
              <span className="metric-label">Google Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section section-alt home-about-section">
        <div className="container grid-12">
          {/* Collage Left (Desktop only) */}
          <div className="about-collage-wrapper reveal hide-on-mobile">
            <div className="collage-container">
              <div className="collage-img-main">
                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop" alt="Classroom Study" className="collage-img rounded-24" />
              </div>
              <div className="collage-img-sub-1 animate-float">
                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=400&auto=format&fit=crop" alt="Port Warehouse Logistics" className="collage-img rounded-24" />
              </div>
              <div className="collage-img-sub-2 animate-float" style={{ animationDelay: '3s' }}>
                <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400&auto=format&fit=crop" alt="Business Mentorship" className="collage-img rounded-24" />
              </div>
            </div>
          </div>

          {/* Story Right */}
          <div className="about-story-content reveal delay-200">
            <SectionHeading 
              badge="About Our Institute"
              title="Rajkot's Elite Export-Import Certification Center"
              centered={false}
            />

            {/* Collage Mobile (Mobile only) */}
            <div className="about-collage-wrapper show-on-mobile" style={{ marginBottom: '24px' }}>
              <div className="collage-container">
                <div className="collage-img-main">
                  <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop" alt="Classroom Study" className="collage-img rounded-24" />
                </div>
              </div>
            </div>

            <p className="story-paragraph">
              Welcome to <strong>Skyflow Institute</strong>, a leading export-import training institute in Gujarat, India. We specialize in transforming ambitious students, traders, and manufacturers into competent international trade managers.
            </p>
            <p className="story-paragraph">
              We make business minds and share real-world, hands-on knowledge to succeed in global trade. Our programs are designed to break down the complexities of international trade rules, documentation, and payments into a simple, easy-to-follow curriculum.
            </p>
            
            <div className="about-pillars">
              <div className="pillar-item reveal delay-300">
                <div className="pillar-icon-badge">✓</div>
                <div>
                  <h4>Build Trade Frameworks</h4>
                  <p>Identify correct products and map global buyer demands systematically.</p>
                </div>
              </div>
              <div className="pillar-item reveal delay-400">
                <div className="pillar-icon-badge">✓</div>
                <div>
                  <h4>Zero Risk Logistics</h4>
                  <p>Learn custom clearances and banking procedures directly from active exporters.</p>
                </div>
              </div>
            </div>
            
            <div className="about-actions reveal delay-500">
              <Button href="/about" variant="secondary">Read Our Full Story</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-founder-section">
        <div className="container grid-12">
          {/* Left Side: Photo Frame (Desktop only) */}
          <div className="founder-photo-wrapper reveal hide-on-mobile">
            <div className="founder-image-container">
              <img src={ceoPhoto} alt="Mr. Aarav Patel" className="founder-img" />
              <div className="founder-badge">
                <span className="badge-title">Mr. Aarav Patel</span>
                <span className="badge-subtitle">Founder, Skyflow Group</span>
              </div>
            </div>
          </div>

          {/* Right Side: Quote & Info */}
          <div className="founder-info-content reveal delay-200">
            <SectionHeading 
              badge="Message From the Owner"
              title="Building Businesses with Clarity & Direction"
              centered={false}
              dark={true}
            />

            {/* Mobile Photo Wrapper (Mobile only) */}
            <div className="founder-photo-wrapper show-on-mobile" style={{ marginBottom: '16px', gridColumn: 'span 4' }}>
              <div className="founder-image-container" style={{ maxWidth: '280px', margin: '0 auto' }}>
                <img src={ceoPhoto} alt="Mr. Aarav Patel" className="founder-img" />
              </div>
            </div>

            {/* Mobile Signature Box (Mobile only) */}
            <div className="founder-signature show-on-mobile" style={{ margin: '0 0 24px 0', borderLeft: '3px solid var(--color-primary)', paddingLeft: '12px' }}>
              <h4 style={{ margin: 0, fontSize: '1.25rem', color: '#ffffff' }}>Mr. Aarav Patel</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--color-primary)' }}>Founder & CEO | Skyflow Group</p>
            </div>
            
            <div className="founder-quote-box">
              <span className="quote-icon">“</span>
              <blockquote>
                Taking risks and failing is not failure. The real failure is never taking a risk.
              </blockquote>
            </div>

            <p className="founder-msg-p">
              When I started my journey, I realized one thing: success comes from execution, not just theory. At Skyflow, I help you learn business practically from shaping the right idea to entering real and global markets.
            </p>
            <p className="founder-msg-p">
              Our approach is not just about theory. We believe in real execution and practical learning, so you don't just gain knowledge—you gain the confidence to take action and enter global markets.
            </p>

            {/* Desktop Signature (Desktop only) */}
            <div className="founder-signature hide-on-mobile">
              <div className="sig-line"></div>
              <h4>Mr. Aarav Patel</h4>
              <p>Founder & CEO | International Trade Consultant</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US (Bento Grid) */}
      <section className="section home-why-section reveal">
        <div className="container">
          <SectionHeading 
            badge="Why Choose Us"
            title="Designed for Real Trade Execution"
            description="We avoid generic slideshow templates. Our practical courses are built to help you establish a real company and secure foreign contracts."
          />

          <div className="bento-grid">
            <div className="reveal delay-100 bento-col-2">
              <BentoCard 
                icon={Globe}
                title="Long-Term Export-Import Strategy"
                description="Learn practical global trade strategies, country-wise demand analysis, and partnership frameworks to scale a sustainable international company."
                className="bento-col-2"
              />
            </div>
            <div className="reveal delay-200">
              <BentoCard 
                icon={Users}
                title="Personalized Mentorship"
                description="Customized training for startup setup, product licensing, and company profiles tailored directly to your trade goals."
              />
            </div>
            <div className="reveal delay-300">
              <BentoCard 
                icon={HeartHandshake}
                title="Fast Expert Support"
                description="Get ongoing, post-training expert support on shipping bills, customs duties, L/C payment verifications, and agent negotiations."
              />
            </div>
            <div className="reveal delay-400 bento-col-2">
              <BentoCard 
                icon={GraduationCap}
                title="Hands-On Field Visits"
                description="Gain real exposure through guided visits to dry ports (ICDs), sea ports, custom houses, container terminals, and warehouses."
                className="bento-col-2"
                highlight={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* COURSES PREVIEW */}
      <section className="section section-alt home-courses-section">
        <div className="container">
          <div className="reveal">
            <SectionHeading 
              badge="Programs"
              title="Practical-Oriented Coaching Formats"
              description="Choose the training schedule that matches your lifestyle. Both offline and online courses teach complete, end-to-end import-export procedures."
            />
          </div>

          <div className="courses-list-container">
            {courseList.map((course, idx) => (
              <div className={`reveal delay-${(idx + 1) * 100}`} key={idx}>
                <CourseCard 
                  title={course.title}
                  mode={course.mode}
                  duration={course.duration}
                  hours={course.hours}
                  targetAudience={course.targetAudience}
                  highlights={course.highlights}
                  image={course.image}
                  link={course.link}
                  onEnquire={handleEnquireClick}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING JOURNEY (Timeline) */}
      <section className="section home-journey-section">
        <div className="container">
          <div className="reveal">
            <SectionHeading 
              badge="Learning Journey"
              title="Your 9-Step Pathway to Export Success"
              description="Follow our tested roadmap designed to transition you from inquiry registration to executing active international containers."
            />
          </div>
          <div className="reveal delay-200">
            <Timeline />
          </div>
        </div>
      </section>

      {/* SUCCESS METRICS */}
      <section className="section section-dark home-success-metrics">
        <div className="container grid-12">
          {/* Left Side: Stats and Info */}
          <div className="metrics-left-content reveal">
            <SectionHeading 
              badge="Global Footprint"
              title="Empowering Global Trade"
              description="Our students and alumni are connected with shipping networks, logistics hubs, and buyer chains worldwide."
              dark={true}
              centered={false}
            />
            
            <div className="metrics-column-grid">
              <div className="metric-box reveal delay-100">
                <span className="metric-big-num"><AnimatedCounter target={1000} suffix="+" /></span>
                <span className="metric-sub-label">Exporters Trained</span>
              </div>
              <div className="metric-box reveal delay-200">
                <span className="metric-big-num"><AnimatedCounter target={14} suffix="+" /></span>
                <span className="metric-sub-label">Curriculum Modules</span>
              </div>
              <div className="metric-box reveal delay-300">
                <span className="metric-big-num"><AnimatedCounter target={100} suffix="%" /></span>
                <span className="metric-sub-label">Practical Sourcing</span>
              </div>
              <div className="metric-box reveal delay-400">
                <span className="metric-big-num"><AnimatedCounter target={24} suffix="/7" /></span>
                <span className="metric-sub-label">Trade Mentor Advisory</span>
              </div>
            </div>
          </div>

          {/* Right Side: Glowing Vector Globe with traveling path animations */}
          <div className="metrics-right-globe reveal delay-200">
            <div className="globe-wrapper">
              <div className="globe-glow"></div>
              
              <svg className="globe-svg" viewBox="0 0 100 100">
                {/* Globe sphere silhouette */}
                <circle cx="50" cy="50" r="45" fill="rgba(11, 15, 25, 0.6)" stroke="rgba(32, 187, 233, 0.25)" strokeWidth="0.4" />
                <circle cx="50" cy="50" r="46.2" fill="none" stroke="rgba(32, 187, 233, 0.15)" strokeWidth="1.2" />

                {/* Longitude grid rings */}
                <ellipse cx="50" cy="50" rx="30" ry="40" fill="none" stroke="rgba(32, 187, 233, 0.1)" strokeWidth="0.2" />
                <ellipse cx="50" cy="50" rx="18" ry="40" fill="none" stroke="rgba(32, 187, 233, 0.1)" strokeWidth="0.2" />
                <ellipse cx="50" cy="50" rx="6" ry="40" fill="none" stroke="rgba(32, 187, 233, 0.1)" strokeWidth="0.2" />
                <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(32, 187, 233, 0.12)" strokeWidth="0.2" />

                {/* Latitude grid lines */}
                <path d="M 16,30 A 40,24 0 0,0 84,30" fill="none" stroke="rgba(32, 187, 233, 0.1)" strokeWidth="0.2" />
                <path d="M 10,50 A 40,40 0 0,0 90,50" fill="none" stroke="rgba(32, 187, 233, 0.12)" strokeWidth="0.2" />
                <path d="M 16,70 A 40,24 0 0,1 84,70" fill="none" stroke="rgba(32, 187, 233, 0.1)" strokeWidth="0.2" />

                {/* Stylized continent clusters (representing Earth landmasses) */}
                {/* Americas */}
                <circle cx="20" cy="32" r="1" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="22" cy="28" r="1.5" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="24" cy="36" r="1.8" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="27" cy="40" r="1" fill="rgba(32, 187, 233, 0.15)" />
                {/* Europe */}
                <circle cx="42" cy="24" r="1.5" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="45" cy="27" r="2" fill="rgba(32, 187, 233, 0.15)" />
                {/* Africa */}
                <circle cx="41" cy="50" r="2" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="44" cy="58" r="2.5" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="46" cy="65" r="1.5" fill="rgba(32, 187, 233, 0.15)" />
                {/* Asia / Russia */}
                <circle cx="68" cy="26" r="2.5" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="72" cy="30" r="3" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="78" cy="36" r="2" fill="rgba(32, 187, 233, 0.15)" />
                {/* India / Southeast Asia */}
                <circle cx="60" cy="45" r="1.8" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="64" cy="48" r="2" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="70" cy="52" r="1.5" fill="rgba(32, 187, 233, 0.15)" />
                <circle cx="74" cy="58" r="2.2" fill="rgba(32, 187, 233, 0.15)" />

                {/* Connection lines (arcs) on Earth outline */}
                {/* USA to Europe */}
                <path id="path-usa-europe" d="M 24,36 Q 34,26 44,28" fill="none" stroke="rgba(32, 187, 233, 0.35)" strokeWidth="0.3" strokeDasharray="1,1" />
                {/* Europe to Dubai */}
                <path id="path-europe-dubai" d="M 44,28 Q 48,35 52,42" fill="none" stroke="rgba(32, 187, 233, 0.35)" strokeWidth="0.3" strokeDasharray="1,1" />
                {/* Dubai to Mundra Port */}
                <path id="path-dubai-mundra" d="M 52,42 Q 55.5,43.5 59,45" fill="none" stroke="rgba(32, 187, 233, 0.35)" strokeWidth="0.3" strokeDasharray="1,1" />
                {/* Mundra to Singapore */}
                <path id="path-mundra-singapore" d="M 59,45 Q 66.5,52.5 74,60" fill="none" stroke="rgba(32, 187, 233, 0.35)" strokeWidth="0.3" strokeDasharray="1,1" />
                {/* Mundra to USA (Long ocean route) */}
                <path id="path-mundra-usa" d="M 59,45 Q 41.5,40.5 24,36" fill="none" stroke="rgba(32, 187, 233, 0.35)" strokeWidth="0.3" strokeDasharray="1,1" />
                {/* Mundra to Europe (Direct) */}
                <path id="path-mundra-europe" d="M 59,45 Q 51.5,36.5 44,28" fill="none" stroke="rgba(32, 187, 233, 0.35)" strokeWidth="0.3" strokeDasharray="1,1" />
                {/* Rajkot to Mundra Local Connection */}
                <path d="M 62,46 Q 60.5,45.5 59,45" fill="none" stroke="rgba(250, 204, 21, 0.7)" strokeWidth="0.4" />

                {/* Traveling dot signals */}
                <circle r="0.6" fill="var(--color-accent)">
                  <animateMotion dur="4s" repeatCount="indefinite" path="M 24,36 Q 34,26 44,28" />
                </circle>
                <circle r="0.6" fill="var(--color-primary)">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M 44,28 Q 48,35 52,42" />
                </circle>
                <circle r="0.6" fill="var(--color-accent)">
                  <animateMotion dur="2.5s" repeatCount="indefinite" path="M 52,42 Q 55.5,43.5 59,45" />
                </circle>
                <circle r="0.6" fill="var(--color-primary)">
                  <animateMotion dur="4.2s" repeatCount="indefinite" path="M 59,45 Q 66.5,52.5 74,60" />
                </circle>
                <circle r="0.6" fill="var(--color-accent)">
                  <animateMotion dur="5.5s" repeatCount="indefinite" path="M 59,45 Q 41.5,40.5 24,36" />
                </circle>
                <circle r="0.6" fill="var(--color-primary)">
                  <animateMotion dur="4.8s" repeatCount="indefinite" path="M 59,45 Q 51.5,36.5 44,28" />
                </circle>

                {/* Glowing target nodes */}
                {/* USA */}
                <circle cx="24" cy="36" r="1" fill="var(--color-primary)" />
                <circle cx="24" cy="36" r="2.5" fill="none" stroke="var(--color-primary)" strokeWidth="0.25" opacity="0.6">
                  <animate attributeName="r" values="1;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0" dur="2s" repeatCount="indefinite" />
                </circle>
                {/* Europe */}
                <circle cx="44" cy="28" r="1" fill="var(--color-primary)" />
                <circle cx="44" cy="28" r="2.5" fill="none" stroke="var(--color-primary)" strokeWidth="0.25" opacity="0.6">
                  <animate attributeName="r" values="1;4" dur="2.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0" dur="2.2s" repeatCount="indefinite" />
                </circle>
                {/* Dubai */}
                <circle cx="52" cy="42" r="1" fill="var(--color-primary)" />
                <circle cx="52" cy="42" r="2.5" fill="none" stroke="var(--color-primary)" strokeWidth="0.25" opacity="0.6">
                  <animate attributeName="r" values="1;4" dur="1.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0" dur="1.8s" repeatCount="indefinite" />
                </circle>
                {/* Singapore */}
                <circle cx="74" cy="60" r="1" fill="var(--color-primary)" />
                <circle cx="74" cy="60" r="2.5" fill="none" stroke="var(--color-primary)" strokeWidth="0.25" opacity="0.6">
                  <animate attributeName="r" values="1;4" dur="2.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0" dur="2.5s" repeatCount="indefinite" />
                </circle>
                {/* Mundra Port */}
                <circle cx="59" cy="45" r="1.1" fill="var(--color-primary)" />
                <circle cx="59" cy="45" r="2.2" fill="none" stroke="var(--color-primary)" strokeWidth="0.25" opacity="0.6">
                  <animate attributeName="r" values="1.1;3.5" dur="2.1s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.6;0" dur="2.1s" repeatCount="indefinite" />
                </circle>
                {/* Rajkot Hub */}
                <circle cx="62" cy="46" r="1.5" fill="var(--color-accent)" />
                <circle cx="62" cy="46" r="3.2" fill="none" stroke="var(--color-accent)" strokeWidth="0.3" opacity="0.8">
                  <animate attributeName="r" values="1.5;4.5" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.8;0" dur="1.5s" repeatCount="indefinite" />
                </circle>

                {/* Country Text Labels */}
                <text x="24" y="32" fill="#94a3b8" fontSize="2.5" fontFamily="var(--font-headings)" fontWeight="bold" textAnchor="middle">USA</text>
                <text x="44" y="24" fill="#94a3b8" fontSize="2.5" fontFamily="var(--font-headings)" fontWeight="bold" textAnchor="middle">Europe</text>
                <text x="52" y="38" fill="#94a3b8" fontSize="2.5" fontFamily="var(--font-headings)" fontWeight="bold" textAnchor="middle">Dubai</text>
                <text x="69" y="46" fill="var(--color-accent)" fontSize="2.5" fontFamily="var(--font-headings)" fontWeight="bold" textAnchor="start">Rajkot</text>
                <text x="59" y="50" fill="var(--color-primary)" fontSize="2.2" fontFamily="var(--font-headings)" fontWeight="semibold" textAnchor="middle">Mundra Port</text>
                <text x="74" y="65" fill="#94a3b8" fontSize="2.5" fontFamily="var(--font-headings)" fontWeight="bold" textAnchor="middle">Singapore</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section home-testimonials-section">
        <div className="container">
          <div className="reveal">
            <SectionHeading 
              badge="Testimonials"
              title="Alumni Success Stories"
              description="Read how our students launched verified companies, selected winning products, and secured profitable export contracts."
            />
          </div>
          <div className="reveal delay-200">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section section-alt home-gallery-section">
        <div className="container">
          <div className="reveal">
            <SectionHeading 
              badge="Gallery Preview"
              title="Life at Skyflow Institute"
              description="Explore photos from our classroom workshops, group mentoring sessions, Mundra port field visits, and graduate award ceremonies."
            />
          </div>
          
          <div className="reveal delay-200">
            <GalleryGrid limit={3} />
          </div>

          <div className="gallery-preview-footer text-center reveal delay-300" style={{ marginTop: '50px', display: 'flex', justifyContent: 'center' }}>
            <Button href="/gallery" variant="secondary">View Full Gallery Grid</Button>
          </div>
        </div>
      </section>

      {/* LATEST BLOGS */}
      <section className="section home-blogs-section">
        <div className="container">
          <div className="reveal">
            <SectionHeading 
              badge="Latest Blogs"
              title="Stay Updated on Global Trade Policies"
              description="Read expert articles and regulatory updates regarding Indian exports, custom clearances, and market changes."
            />
          </div>

          <div className="home-blogs-grid">
            <div className="blog-item-card reveal delay-100">
              <div className="blog-img-wrapper">
                <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=400&auto=format&fit=crop" alt="Exporters Fail" className="blog-img" />
              </div>
              <div className="blog-card-content">
                <span className="blog-card-meta">📅 July 8, 2026 • ⏱ 3 min read</span>
                <h3 className="blog-card-title"><Link to="/blog">Why 80% of New Exporters Fail in Just 2 Years</Link></h3>
                <p className="blog-card-excerpt">Starting an export business sounds lucrative, but key gaps in market identification and sourcing strategy result in high failure rates. Learn how to bypass them...</p>
                <Link to="/blog" className="blog-card-more">Read Full Article →</Link>
              </div>
            </div>

            <div className="blog-item-card reveal delay-200">
              <div className="blog-img-wrapper">
                <img src="https://images.unsplash.com/photo-1590779037667-27160ad21ae1?q=80&w=400&auto=format&fit=crop" alt="Onion export ban" className="blog-img" />
              </div>
              <div className="blog-card-content">
                <span className="blog-card-meta">📅 June 24, 2026 • ⏱ 4 min read</span>
                <h3 className="blog-card-title"><Link to="/blog">India Prohibits Exporting Onions: What are the ramifications?</Link></h3>
                <p className="blog-card-excerpt">Rainfall anomalies and natural disasters have caused a temporary ban on onion shipments. We analyze the policy impact and alternative product avenues...</p>
                <Link to="/blog" className="blog-card-more">Read Full Article →</Link>
              </div>
            </div>

            <div className="blog-item-card reveal delay-300">
              <div className="blog-img-wrapper">
                <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=400&auto=format&fit=crop" alt="Import-Export Courses" className="blog-img" />
              </div>
              <div className="blog-card-content">
                <span className="blog-card-meta">📅 May 15, 2026 • ⏱ 3 min read</span>
                <h3 className="blog-card-title"><Link to="/blog">Import-Export Courses: Handling the World of Trade</Link></h3>
                <p className="blog-card-excerpt">Understanding letters of credit, customs clearances, and FEMA regulations is critical to scaling without losing capital. We outline the ultimate learning path...</p>
                <Link to="/blog" className="blog-card-more">Read Full Article →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section section-alt home-faq-section">
        <div className="container grid-12">
          {/* FAQ Left */}
          <div className="faq-left-info reveal">
            <SectionHeading 
              badge="FAQ"
              title="Frequently Asked Questions"
              description="Have questions regarding admission, course fee structures, or licensing requirements? Check our quick answers or contact our team directly."
              centered={false}
            />
            <div className="faq-decor animate-float hide-on-mobile">
              <div className="faq-decor-box">
                <h4>Confused about company setup?</h4>
                <p>We provide company registration guidance in Module 4.</p>
                <Button onClick={handleEnquireClick} variant="outline" className="faq-decor-btn">Ask an Expert</Button>
              </div>
            </div>
          </div>

          {/* FAQ Right */}
          <div className="faq-right-accordion reveal delay-200">
            <Accordion items={faqItems} />
          </div>

          {/* Mobile FAQ decor (Mobile only) */}
          <div className="faq-decor show-on-mobile reveal" style={{ gridColumn: 'span 4', marginTop: '24px' }}>
            <div className="faq-decor-box">
              <h4>Confused about company setup?</h4>
              <p>We provide company registration guidance in Module 4.</p>
              <Button onClick={handleEnquireClick} variant="outline" className="faq-decor-btn">Ask an Expert</Button>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="section section-dark home-final-cta reveal">
        <div className="container final-cta-container">
          <div className="cta-glow-blur animate-pulse-glow"></div>
          <h2 className="final-cta-title">Ready to Take Your Business Global?</h2>
          <p className="final-cta-description">
            Enroll today in Rajkot's premium export-import practical coaching programs. Select a batch option and secure your seat.
          </p>
          <div className="final-cta-buttons">
            <Button onClick={handleEnquireClick} variant="white">Book a Demo Call</Button>
            <Button href="https://wa.me/919727713491" variant="outline" target="_blank">Chat on WhatsApp</Button>
          </div>
        </div>
      </section>

      {/* ENQUIRY MODAL POPUP */}
      {showEnquiryModal && (
        <div className="modal-overlay" onClick={() => setShowEnquiryModal(false)}>
          <div className="modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowEnquiryModal(false)}>×</button>
            <div className="modal-header">
              <h2>Request a Callback</h2>
              <p>Fill out the form below to enquire about course syllabus, fees, and next batch timings.</p>
            </div>
            <ContactForm successMessage="Enquiry submitted successfully! Our expert trade mentor will call you back within 24 hours." />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
