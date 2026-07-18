import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Accordion from '../components/Accordion';
import Button from '../components/Button';
import ContactForm from '../components/ContactForm';
import './Courses.css';

const Courses = () => {
  const [showModal, setShowModal] = useState(false);

  const modules = [
    {
      title: 'Module 01: Why Export or Import? (Trade Fundamentals)',
      content: (
        <ul className="module-details-list">
          <li>What is Export-Import Business? & its scope in India</li>
          <li>Opportunities in Export-Import sector & career paths</li>
          <li>Exporters-Importers and their classification types</li>
          <li>Basic documentation overview for global trading</li>
          <li>Understanding Export-Import Rules and Government regulations</li>
          <li>India\'s rising leadership in international trade channels</li>
          <li>Role of FEMA (Foreign Exchange Management Act) in imports/exports</li>
          <li>Role of FTP (Foreign Trade Policy) and trade benefits</li>
        </ul>
      )
    },
    {
      title: 'Module 02: Product Selection (What to Trade)',
      content: (
        <ul className="module-details-list">
          <li>How to decide what to export or import</li>
          <li>Sourcing strategies: starting export on a small or zero budget</li>
          <li>Why product selection is the foundation of profitability</li>
          <li>Methods to perform country-wise demand analysis</li>
          <li>Selecting matching products, target markets, and country combinations</li>
          <li>Product demand forecasting & case-by-case analysis</li>
        </ul>
      )
    },
    {
      title: 'Module 03: Market Identification (Where to Trade)',
      content: (
        <ul className="module-details-list">
          <li>Locating foreign buyer demand: Where to export?</li>
          <li>Secondary and primary market research techniques</li>
          <li>Practical analysis of country restrictions and duties</li>
          <li>Step-by-step guidance on selecting a market for export</li>
          <li>Identifying potential buyers through offline networks, digital systems, and trade agents</li>
          <li>Conducting real-world market checks and feasibility studies</li>
        </ul>
      )
    },
    {
      title: 'Module 04: Startup Setup (Export Readiness)',
      content: (
        <ul className="module-details-list">
          <li>Defining International Marketing & positioning your startup</li>
          <li>Understanding why global buyers will buy from a new firm</li>
          <li>Creating your Exporter-Importer corporate profile</li>
          <li>Choosing a company name, logo, corporate brochure design</li>
          <li>Setting up a professional website and business email IDs</li>
          <li>Social media presence configurations for trade verification</li>
          <li>Understanding Export Promotion Council (EPC) benefits</li>
          <li>List of EPCs per product & registering with your matching council</li>
        </ul>
      )
    },
    {
      title: 'Module 05: Connectivity Towards Buyers',
      content: (
        <ul className="module-details-list">
          <li>Sourcing networks: How to find global buyers</li>
          <li>Customer relationship management (CRM) for international clients</li>
          <li>Closer approach strategies for initial communication with foreign buyers</li>
          <li>Building credibility & trust via digital verification</li>
        </ul>
      )
    },
    {
      title: 'Module 06: Practical Digital Marketing',
      content: (
        <ul className="module-details-list">
          <li>Leveraging digital channels to attract inbound buyers</li>
          <li>Keyword research: Using high-intent search terms to locate buyers</li>
          <li>Cold emailing templates and email marketing strategies</li>
          <li>Analyzing critical export websites and trade tools</li>
          <li>Utilizing B2B portals (Alibaba, IndiaMart, GlobalSources) & LinkedIn networks</li>
        </ul>
      )
    },
    {
      title: 'Module 07: Export-Import Documentations',
      content: (
        <ul className="module-details-list">
          <li>Individual documentation practice sessions</li>
          <li>How to export and import samples via courier and post</li>
          <li>Negotiating with international courier companies for low rates</li>
          <li>Drafting Commercial & Regulatory Documents (Proforma Invoice, Pack List)</li>
          <li>Structuring a bulletproof Sales/Purchase Contract</li>
          <li>Pre-shipment & post-shipment documentation checklists</li>
        </ul>
      )
    },
    {
      title: 'Module 08: Customs Clearance, Quality Control & Inspection',
      content: (
        <ul className="module-details-list">
          <li>Step-by-step logistics configurations: IEC, RCMC, GST, LUT filings</li>
          <li>Container stuffings: Factory Stuffing, Self-Sealing, Dock/Port, ICD, and CFS stuffings</li>
          <li>Role of the Customs House Agent (CHA) and how to hire one</li>
          <li>First shipment preparations: common errors to avoid</li>
          <li>Role of shipping agents in filing Shipping Bills at Sea, Air, ICD, or land stations</li>
        </ul>
      )
    },
    {
      title: 'Module 09: Logistics (By Sea / By Air / By Road)',
      content: (
        <ul className="module-details-list">
          <li>What is logistics & supply chain management in international trade?</li>
          <li>Container types, load capacities, volume dimensions (20ft, 40ft, Reefer)</li>
          <li>Packaging standards: different packaging types for different commodities</li>
          <li>Vessel types & ocean line roles in shipping containers</li>
          <li>Mastering INCOTERMS 2020 (FOB, CIF, EXW, DDP, etc.)</li>
          <li>Partial shipments (LCL), Full Container Loads (FCL), and transshipments</li>
        </ul>
      )
    },
    {
      title: 'Module 10: Banking, Payments & Finance (RBI, FEMA, FOREX)',
      content: (
        <ul className="module-details-list">
          <li>Understanding FEMA guidelines & foreign exchange flows</li>
          <li>Role of commercial banks in securing payments</li>
          <li>How to secure trade finance for exports</li>
          <li>Pre-shipment finance: Export Packing Credit (EPC), PCFC, FCTL options</li>
          <li>Securing payments via Letter of Credit (L/C), Advance Payment, and DP/DA terms</li>
        </ul>
      )
    },
    {
      title: 'Module 11: Import Operations (All About Imports)',
      content: (
        <ul className="module-details-list">
          <li>Selecting correct products & sourcing countries for imports</li>
          <li>Practical duty calculation: customs duty, IGST, anti-dumping duty</li>
          <li>How to pay import duties through icegate</li>
          <li>Making import order agreements & supplier checks</li>
          <li>Reviewing essential import documents (Bill of Lading, Certificate of Origin)</li>
        </ul>
      )
    },
    {
      title: 'Module 12: Communication & Negotiation Skills',
      content: (
        <ul className="module-details-list">
          <li>How to approach global buyers over the phone or email</li>
          <li>Structuring initial business proposal templates</li>
          <li>Negotiation techniques: handling price requests, MOQ, payment terms</li>
          <li>Convincing clients through WhatsApp & social media communication</li>
        </ul>
      )
    },
    {
      title: 'Module 13: Your Product Case Study & Work Layout',
      content: (
        <ul className="module-details-list">
          <li>Registering your trade business (Proprietorship, LLP, Pvt Ltd)</li>
          <li>Product-specific licensing requirements (APEDA, Spices Board, Texprocil)</li>
          <li>One-to-One mentoring meeting to evaluate your export ready plan</li>
          <li>Creating your business roadmap and task layout</li>
        </ul>
      )
    },
    {
      title: 'Module 14: Awareness & Prevention of Frauds',
      content: (
        <ul className="module-details-list">
          <li>Case studies of common international trade frauds & loss events</li>
          <li>Securing shipments through ECGC credit insurance coverage</li>
          <li>How to avoid scam buyer patterns and identify red flags</li>
          <li>Legal dispute channels & conflict resolution frameworks</li>
        </ul>
      )
    }
  ];

  return (
    <div className="courses-page-wrapper">
      {/* Header */}
      <section className="courses-header-section section-dark">
        <div className="container animate-fade">
          <SectionHeading 
            badge="Programs"
            title="Practical Export-Import Curriculum"
            description="Our syllabus is built on real shipping bills and live case studies. Learn how to launch your international trade company step-by-step."
            dark={true}
          />
        </div>
      </section>

      {/* Batches Breakdown */}
      <section className="section batch-formats-section">
        <div className="container grid-12">
          
          {/* Offline Card */}
          <div className="batch-card-col reveal">
            <div className="format-card">
              <div className="format-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop" 
                  alt="Offline classroom learning" 
                  className="format-card-img" 
                />
              </div>
              <div className="format-card-content">
                <span className="format-badge">Offline Classroom</span>
                <h3>Global Market Program (Rajkot)</h3>
                <p className="format-desc">Ideal for Rajkot manufacturers, startup founders, and local business owners seeking hands-on mentoring.</p>
                <div className="format-specs">
                  <div className="spec-item">⏱ <strong>Duration:</strong> 8-Week Program</div>
                  <div className="spec-item">📚 <strong>Hours:</strong> 9 Hours per week (Flexible Timings)</div>
                  <div className="spec-item">🚢 <strong>Exposure:</strong> 50+ Hours Practical + Port Visit</div>
                </div>
                <ul className="format-list">
                  <li>Face-to-face product selection guidance</li>
                  <li>One-to-one mentoring session with real exporter</li>
                  <li>Live classroom buyer communication mockups</li>
                  <li>ICD or sea port clearance walk-through</li>
                </ul>
                <Button onClick={() => setShowModal(true)} variant="primary">Enquire for Next Batch</Button>
              </div>
            </div>
          </div>

          {/* Online Card */}
          <div className="batch-card-col reveal delay-200">
            <div className="format-card highlight">
              <div className="format-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" 
                  alt="Online live webinar" 
                  className="format-card-img" 
                />
              </div>
              <div className="format-card-content">
                <span className="format-badge">Online Live</span>
                <h3>Advanced Trade Course (National)</h3>
                <p className="format-desc">Designed for working professionals, remote traders, and students looking for comprehensive online trade instruction.</p>
                <div className="format-specs">
                  <div className="spec-item">⏱ <strong>Duration:</strong> 30-Hour Practical Course</div>
                  <div className="spec-item">📚 <strong>Lectures:</strong> Interactive live webinars</div>
                  <div className="spec-item">🌟 <strong>Support:</strong> Lifetime trade mentor advisory</div>
                </div>
                <ul className="format-list">
                  <li>Access to digital email sourcing templates</li>
                  <li>Comprehensive INCOTERMS 2020 training</li>
                  <li>Duty calculation & bank finance guides</li>
                  <li>Access to private trade alumni community</li>
                </ul>
                <Button onClick={() => setShowModal(true)} variant="white">Book a Demo Session</Button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 14-Module Syllabus */}
      <section className="section section-alt syllabus-section">
        <div className="container">
          <SectionHeading 
            badge="Syllabus"
            title="Comprehensive 14-Module Curriculum"
            description="Toggle the headers below to inspect the detailed topics covered under each practical module of our course."
          />

          <div className="grid-12 syllabus-layout-wrapper">
            <div className="syllabus-accordion-col reveal">
              <Accordion items={modules} allowMultiple={true} />
            </div>

            <div className="syllabus-visual-col reveal delay-200">
              <div className="syllabus-image-card">
                <img 
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop" 
                  alt="Reviewing commercial trade documentation" 
                  className="syllabus-visual-img" 
                />
                <div className="syllabus-visual-caption">
                  <h4>100% Practical Course Materials</h4>
                  <p>Study live shipping contracts, customs documentation, and L/C drafts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-dark courses-cta-section">
        <div className="container courses-cta-container">
          <h2>Ready to register for the upcoming batch?</h2>
          <p>Request details on fee structures, batch starting dates, and registration procedures.</p>
          <Button onClick={() => setShowModal(true)} variant="primary">Request Callback</Button>
        </div>
      </section>

      {/* modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setShowModal(false)}>×</button>
            <div className="modal-header">
              <h2>Request Program Callback</h2>
              <p>Fill details below to get direct advisory call about our import-export course.</p>
            </div>
            <ContactForm successMessage="Details received! Our program coordinator will call you back shortly." />
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
