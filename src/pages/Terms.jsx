import React from 'react';
import SectionHeading from '../components/SectionHeading';
import './Legal.css';

const Terms = () => {
  return (
    <div className="legal-page-wrapper">
      <section className="legal-header-section section-dark">
        <div className="container animate-fade">
          <SectionHeading 
            badge="Terms & Conditions"
            title="Syllabus Attendance Rules"
            description="Last Updated: July 10, 2026. Please review our institute policies on batch timings, cancellations, and mentorship rules."
            dark={true}
          />
        </div>
      </section>

      <section className="section legal-body-section">
        <div className="container legal-content">
          <h3>1. Course Enrolment & Batch Slots</h3>
          <p>Admission to our 8-week offline batches or 30-hour online courses is granted after registration. Since batch numbers are capped to ensure personalized mentoring, seats are confirmed on a first-come, first-served basis.</p>

          <h3>2. Attendance & Field Exposure</h3>
          <p>Practical modules (specifically customs clearance and container stuffing studies) rely heavily on active engagement. Offline students are required to attend scheduled port/ICD field visits to receive their certificates.</p>

          <h3>3. Intellectual Property</h3>
          <p>Course notes, custom shipping calculators, and email templates provided by Skyflow trade mentors are the intellectual property of Skyflow Global Private Limited. Re-distribution or commercial sale of these training resources is prohibited.</p>

          <h3>4. Post-Training Lifetime Support</h3>
          <p>Lifetime trade mentorship support is provided subject to fair-use guidelines. Support covers advice on documentation, payments (L/Cs), and customs clearance. It does not replace independent legal, tax, or financial audit liabilities.</p>

          <h3>5. Limitation of Liability</h3>
          <p>Skyflow Institute provides practical training to build business competence. We do not guarantee import-export order volumes, profits, or specific customs timelines for individual student operations.</p>
        </div>
      </section>
    </div>
  );
};

export default Terms;
