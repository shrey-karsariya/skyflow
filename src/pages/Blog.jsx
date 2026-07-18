import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    title: 'Why 80% of New Exporters Fail in Just 2 Years',
    date: 'July 8, 2026',
    author: 'Admin',
    category: 'Trade Strategy',
    readTime: '3 min read',
    excerpt: 'Starting an export business sounds highly lucrative, but key gaps in market identification, product sourcing, and pricing calculations result in high failure rates. Learn how to navigate these challenges.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop',
    content: (
      <div className="blog-full-article">
        <p>Many aspiring entrepreneurs are attracted to the export-import sector by stories of massive profit margins. However, statistics show that nearly 80% of first-time exporters shut down their trade operations within the first 24 months. Why does this happen?</p>
        
        <h3>1. Selecting the Wrong Product</h3>
        <p>New exporters often choose products based on generic reports or what is currently trending, without analyzing local sourcing capacities. If you cannot secure stable, high-quality sourcing at competitive prices locally (e.g. in Rajkot or surrounding Gujarat manufacturing zones), your international orders will fail.</p>
        
        <h3>2. Inability to Verify Foreign Buyers</h3>
        <p>A major risk in international trade is landing on credit-unworthy or fake buyers. Many beginners do not know how to verify clients through government agencies (like ECGC), trade registries, or reference checks, resulting in cargo dispatch with unpaid invoices.</p>
        
        <h3>3. Neglecting Banking & Payment Terms</h3>
        <p>Failing to secure payments via solid Letters of Credit (L/C) or advance structures is fatal. Exporters often agree to risky open account terms to secure buyers, leading to immediate cash-flow collapse when payments are delayed.</p>
        
        <blockquote>
          <strong>The Solution:</strong> Establish a structured work roadmap, conduct product demand analysis first, and execute trade through secure payment mechanisms under expert mentorship guidance.
        </blockquote>
      </div>
    )
  },
  {
    id: 2,
    title: 'India Prohibits Exporting Onions: What are the ramifications?',
    date: 'June 24, 2026',
    author: 'Admin',
    category: 'Trade Regulations',
    readTime: '4 min read',
    excerpt: 'Rainfall anomalies and natural disasters have caused a temporary ban on onion shipments. We analyze the policy impact and alternative product avenues.',
    image: 'https://images.unsplash.com/photo-1590779037667-27160ad21ae1?q=80&w=800&auto=format&fit=crop',
    content: (
      <div className="blog-full-article">
        <p>In response to fluctuating domestic yields and severe weather conditions affecting agricultural outputs, the Indian government has announced temporary prohibitions on onion exports. Let\'s unpack the effects of this policy.</p>
        
        <h3>1. Impact on Domestic and International Prices</h3>
        <p>By restricting outward trade flows, the government stabilizes local availability, capping inflation in local retail markets. Internationally, however, reliance on Indian onions in neighboring markets (like Bangladesh, Nepal, Sri Lanka, and parts of the Middle East) leads to sharp price hikes and supply chain shifts.</p>
        
        <h3>2. Alternative Sourcing Channels</h3>
        <p>Foreign buyers are forced to redirect logistics contracts to other exporting countries like Egypt, Turkey, or China to fulfill agricultural imports. This shifts long-term cargo routes away from Indian ports.</p>
        
        <h3>3. Pivot Strategies for Agricultural Exporters</h3>
        <p>Firms specializing in onion trade should not halt operations. Indian exporters can successfully pivot to processed agricultural commodities (like dehydrated onion powder or onion flakes), which often bypass standard raw bans and carry higher margins.</p>
      </div>
    )
  },
  {
    id: 3,
    title: 'Import-Export Courses: Handling the World of International Trade',
    date: 'May 15, 2026',
    author: 'Admin',
    category: 'Trade Education',
    readTime: '3 min read',
    excerpt: 'Understanding letters of credit, customs clearances, and FEMA regulations is critical to scaling without losing capital. We outline the ultimate learning path.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    content: (
      <div className="blog-full-article">
        <p>Navigating global commerce requires a firm handle on legal frameworks, maritime logistics, and currency conversions. While theoretical courses offer standard dictionary definitions, execution-level courses build trade confidence.</p>
        
        <h3>1. Mastering Trade Documentation</h3>
        <p>Errors in Bill of Lading, Certificate of Origin, or Proforma invoices lead to heavy demurrage costs at port terminals. Practical courses teach you how to write these documents yourself.</p>
        
        <h3>2. Understanding Logistics & INCOTERMS</h3>
        <p>Knowing the boundaries of risk transfer (e.g. from FOB to CIF) prevents cargo loss disputes. Every importer must understand ocean freight capacities, FCL vs LCL consolidations, and container stuffing types.</p>
        
        <h3>3. Navigating Foreign Exchange Controls</h3>
        <p>Understanding RBI rules, currency hedging, and FEMA guidelines ensures smooth repatriation of export earnings without legal complications. Proper certification bridges the gap between fear and trade success.</p>
      </div>
    )
  }
];

const Blog = () => {
  const [activeArticle, setActiveArticle] = useState(null);

  const featuredPost = blogPosts[0];
  const secondaryPosts = blogPosts.slice(1);

  return (
    <div className="blog-page-wrapper">
      {/* Title */}
      <section className="blog-header-section section-dark">
        <div className="container animate-fade">
          <SectionHeading 
            badge="News & Updates"
            title="Skyflow Global Trade Insights"
            description="Read policy updates, exporter case studies, and shipping logistics advisory compiled by our trade experts."
            dark={true}
          />
        </div>
      </section>

      {/* Main Blog Container */}
      <section className="section blog-posts-section">
        <div className="container">
          
          {/* Featured Post */}
          <div className="featured-post-card" onClick={() => setActiveArticle(featuredPost)}>
            <div className="featured-img-wrapper">
              <img src={featuredPost.image} alt={featuredPost.title} className="featured-img" />
              <span className="featured-cat-tag">{featuredPost.category}</span>
            </div>
            <div className="featured-content">
              <div className="blog-meta">
                <span>📅 {featuredPost.date}</span>
                <span>•</span>
                <span>⏱ {featuredPost.readTime}</span>
                <span>•</span>
                <span>✍ By {featuredPost.author}</span>
              </div>
              <h2 className="featured-title">{featuredPost.title}</h2>
              <p className="featured-excerpt">{featuredPost.excerpt}</p>
              <span className="featured-readmore-btn">Read Full Article →</span>
            </div>
          </div>

          <div className="divider-gradient" style={{ margin: '60px 0' }}></div>

          {/* Secondary Posts Grid */}
          <h3 className="grid-heading-title">More Trade Articles</h3>
          <div className="secondary-blogs-grid">
            {secondaryPosts.map((post) => (
              <div key={post.id} className="blog-grid-card" onClick={() => setActiveArticle(post)}>
                <div className="blog-card-img-container">
                  <img src={post.image} alt={post.title} className="blog-card-image" />
                  <span className="blog-card-cat-badge">{post.category}</span>
                </div>
                <div className="blog-card-text">
                  <div className="blog-meta">
                    <span>📅 {post.date}</span>
                    <span>•</span>
                    <span>⏱ {post.readTime}</span>
                  </div>
                  <h4 className="blog-card-heading">{post.title}</h4>
                  <p className="blog-card-desc">{post.excerpt}</p>
                  <span className="blog-card-cta">Read More →</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ARTICLE READER LIGHTBOX */}
      {activeArticle && (
        <div className="article-modal-overlay" onClick={() => setActiveArticle(null)}>
          <div className="article-modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <button className="article-modal-close" onClick={() => setActiveArticle(null)}>×</button>
            <div className="article-modal-header">
              <span className="article-badge">{activeArticle.category}</span>
              <div className="blog-meta" style={{ margin: '12px 0 20px' }}>
                <span>📅 {activeArticle.date}</span>
                <span>•</span>
                <span>⏱ {activeArticle.readTime}</span>
                <span>•</span>
                <span>✍ By {activeArticle.author}</span>
              </div>
              <h2>{activeArticle.title}</h2>
            </div>
            
            <img src={activeArticle.image} alt={activeArticle.title} className="article-modal-banner" />
            
            <div className="article-modal-body">
              {activeArticle.content}
            </div>

            <div className="article-modal-footer">
              <Button onClick={() => setActiveArticle(null)} variant="secondary">Close Article</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
