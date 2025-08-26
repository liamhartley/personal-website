import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import SocialIcons from './SocialIcons';

function About() {
  return (
    <div>
      <Header />

      <div className="line">&nbsp;</div>

      <br /><br />

      <div className="index_image">
        <img src="/images/portrait2.png" alt="Liam Hartley at Brighton beach" className="responsive" />
      </div>

      <div className="about_header">
        <p>
          i'm a data engineer who is passionate
          <br />
          about data driven decisions
        </p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Data Engineering & Analytics</h2>
          <p>
            I'm a Senior Data Engineer with expertise in building scalable data infrastructure and 
            implementing data-driven solutions. My work spans across Python, SQL, AWS, and modern 
            data engineering technologies. I've led data engineering teams and helped organizations 
            transform their data capabilities, from interview preparation guides to complex betting 
            algorithms and high-frequency trading systems.
          </p>
        </div>

        <div className="about-section">
          <h2>Systematic Sports & Betting Strategy</h2>
          <p>
            I'm the founder of Systematic Sports, where I combine data science with sports betting 
            to create systematic, value-based betting strategies. Our approach uses advanced statistical 
            modeling, Python algorithms, and real-time data analysis to identify profitable betting 
            opportunities across multiple football leagues. We've developed comprehensive guides on 
            value betting, the Kelly Criterion, and systematic betting methodologies.
          </p>
        </div>

        <div className="about-section">
          <h2>Writing & Thought Leadership</h2>
          <p>
            I write extensively on data engineering, betting strategies, and technology ethics. 
            My work has been featured in Python in Plain English, DataDrivenInvestor, The Startup, 
            and Digital Diplomacy. I cover topics from data engineering career advice and interview 
            preparation to algorithmic ethics, social media's impact on society, and the future of 
            internet sovereignty.
          </p>
        </div>

        <div className="about-section">
          <h2>Technology & Innovation</h2>
          <p>
            My experience includes high-frequency crypto trading algorithms, machine learning models 
            for sports prediction, and developing data pipelines that process millions of data points. 
            I'm passionate about the ethical implications of algorithms and technology's role in 
            shaping our digital future. From building betting models for six football leagues to 
            analyzing the impact of social media on democracy, I explore the intersection of data, 
            technology, and society.
          </p>
        </div>

        <div className="about-section">
          <h2>Career & Mentorship</h2>
          <p>
            As a former Data Engineering Manager, I've helped countless professionals navigate their 
            careers in data engineering. I've created comprehensive interview guides, resume tips, 
            and career advice that have been widely shared across the data community. My approach 
            combines technical expertise with practical career guidance.
          </p>
        </div>
      </div>

      <br /><br />

      <div className="index_image_p">
        <img src="/images/stormybridge_p.png" alt="Tower Bridge in black and white, Central London" className="responsive" />
      </div>
      <div className="index_image_p">
        <img src="/images/clearbridge_p.png" alt="Tower Bridge on a clear day, Central London" className="responsive" />
      </div>

      <div className='about_header'>
        <p>
          powered by html, aws and coffee
        </p>
      </div>
      <br />
      <div className="line"></div>

      {/* Footer with social links */}
      <div className="footer">
        <div className="footer-content">
          <SocialIcons />
        </div>
      </div>

      <div className="about_header">
        <p style={{color: 'rgb(210,210,210)'}}>&#169; 2023 liam hartley ltd - all rights reserved</p>
      </div>
    </div>
  );
}

export default About;
