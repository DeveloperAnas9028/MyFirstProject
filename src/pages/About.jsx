import React from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Info, Target, Zap, ShieldCheck, Truck, Heart } from 'lucide-react';

const About = () => {
  return (
    <>
      <Header />
      <div className="modern-about-container">
        
        {/* Hero Section */}
        <div className="about-hero-section">
          <div className="about-hero-overlay"></div>
          <div className="about-hero-content">
            <span className="hero-badge"><Info size={16}/> Who We Are</span>
            <h1>Designed for the <span>Modern Journey</span></h1>
            <p>
              ShoeComm isn't just about footwear. We're about performance, durability, and a relentless pursuit of comfort. Elevate every step you take.
            </p>
          </div>
        </div>

        {/* Our Story & Mission */}
        <div className="about-split-section">
          <div className="split-card story-card">
            <div className="icon-wrapper"><Heart size={28} /></div>
            <h2>Our Story</h2>
            <p>ShoeComm started with a simple idea — to create footwear that blends comfort with modern style. From casual sneakers to performance shoes, our products are designed to support your journey whether you're walking through the city or chasing your goals.</p>
          </div>
          
          <div className="split-card mission-card">
            <div className="icon-wrapper"><Target size={28} /></div>
            <h2>Our Mission</h2>
            <p>To deliver high-quality footwear that enhances comfort, performance, and style. We aim to make every step better by using durable materials and thoughtful design.</p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="about-features-container">
          <div className="features-header">
            <h2>Why Choose ShoeComm?</h2>
            <div className="heading-line"></div>
          </div>
          
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><ShieldCheck size={32} /></div>
              <h3>Premium Quality</h3>
              <p>Crafted with durable, high-grade materials to ensure long-lasting comfort and resilience.</p>
            </div>
            
            <div className="feature-item">
               <div className="feature-icon"><Zap size={32} /></div>
              <h3>Cloud Comfort</h3>
              <p>Engineered with ergonomic soles so that every single step feels smooth and effortless.</p>
            </div>

            <div className="feature-item">
               <div className="feature-icon"><Truck size={32} /></div>
              <h3>Fast Delivery</h3>
              <p>Get your favorite shoes delivered quickly, safely, and securely directly to your doorstep.</p>
            </div>
          </div>
        </div>

        {/* Closing Banner */}
        <div className="about-closing-banner">
          <h2>Step Into Confidence</h2>
          <p>At ShoeComm, we believe that the right pair of shoes can transform your day. Walk with confidence, style, and comfort.</p>
          <button className="about-cta-btn">Explore Collection</button>
        </div>

      </div>
      <Footer />
    </>
  );
};

export default About;