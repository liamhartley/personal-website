import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import SocialIcons from './SocialIcons';

function Writing() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Consolidated tags mapping
  const tagMapping = {
    'Betting Guide': 'betting',
    'Betting': 'betting',
    'Career': 'career',
    'Lifestyle': 'lifestyle',
    'Strategy': 'betting',
    'Mathematics': 'betting',
    'Data Science': 'career',
    'Crypto': 'finance',
    'Ethics': 'technology',
    'Social Media': 'technology',
    'Politics': 'technology'
  };

  const articles = [
    {
      id: 1,
      title: "Football Value Betting Guide 2023/24",
      originalTag: "Betting Guide",
      date: "Sep 4, 2023",
      blurb: "The Complete Guide to Value Betting (EV) in Football",
      publication: "Systematic Sports",
      url: "https://liamjhartley.medium.com/football-value-betting-guide-2023-24-the-complete-guide-to-value-betting-ev-in-football"
    },
    {
      id: 2,
      title: "Tony Bloom the Brighton & Hove majority owner and famous Value Better",
      originalTag: "Betting",
      date: "Sep 4, 2023",
      blurb: "Exploring the success story of Tony Bloom and his value betting strategies",
      publication: "Systematic Sports",
      url: "https://liamjhartley.medium.com/tony-bloom-the-brighton-hove-majority-owner-and-famous-value-better"
    },
    {
      id: 3,
      title: "The Data Engineering Interview Guide",
      originalTag: "Career",
      date: "Dec 27, 2022",
      blurb: "The best preparation tool for your Data Engineering interview with questions and answers by a former Data Engineering Manager",
      publication: "Python in Plain English",
      url: "https://python.plainenglish.io/the-data-engineering-interview-guide"
    },
    {
      id: 4,
      title: "Why I Stopped Being a Digital Nomad",
      originalTag: "Lifestyle",
      date: "Feb 18, 2024",
      blurb: "The experiences that led me to stop being a Digital Nomad",
      publication: "The Startup",
      url: "https://medium.com/swlh/why-i-stopped-being-a-digital-nomad"
    },
    {
      id: 5,
      title: "Systematic Betting Strategy",
      originalTag: "Strategy",
      date: "Sep 23, 2024",
      blurb: "Betting £1,000 on the algorithm and £1,000 on my ball knowledge for Season 4",
      publication: "Systematic Sports",
      url: "https://liamjhartley.medium.com/systematic-betting-strategy"
    },
    {
      id: 6,
      title: "Bet Sizing and the Kelly Criterion",
      originalTag: "Mathematics",
      date: "Nov 5, 2023",
      blurb: "Bet Smarter, Not Bigger",
      publication: "Systematic Sports",
      url: "https://liamjhartley.medium.com/bet-sizing-and-the-kelly-criterion"
    },
    {
      id: 7,
      title: "Top 3 Data Engineering Resume Tips",
      originalTag: "Career",
      date: "Sep 11, 2023",
      blurb: "By a former Data Engineering Manager",
      publication: "Python in Plain English",
      url: "https://python.plainenglish.io/top-3-data-engineering-resume-tips"
    },
    {
      id: 8,
      title: "Accurately Predicting Football with Python & SQL",
      originalTag: "Data Science",
      date: "May 10, 2022",
      blurb: "And betting on the outcomes",
      publication: "Systematic Sports",
      url: "https://liamjhartley.medium.com/accurately-predicting-football-with-python-sql-9353ad0e6856"
    },
    {
      id: 9,
      title: "High Frequency Crypto Trading & Q1 Results",
      originalTag: "Crypto",
      date: "Sep 29, 2021",
      blurb: "Running 1000s of simulations to find alpha",
      publication: "DataDrivenInvestor",
      url: "https://medium.datadriveninvestor.com/high-frequency-crypto-trading-q1-results-5b208212d455"
    },
    {
      id: 10,
      title: "Python Betting Model for Six Football Leagues",
      originalTag: "Betting",
      date: "Jan 1, 2021",
      blurb: "Using statistics, Pandas, BeautifulSoup and AWS to identify value bets",
      publication: "Systematic Sports",
      url: "https://liamjhartley.medium.com/python-betting-model-for-six-football-leagues-11b6ccd8cd54"
    },
    {
      id: 11,
      title: "the ethics of algorithms",
      originalTag: "Ethics",
      date: "12th august 2020",
      blurb: "algorithms are dictating how we think by choosing what we see on a daily basis. No one knows how they do it, so no one is accountable.",
      publication: "The Startup",
      url: "https://medium.com/swlh/the-ethics-of-algorithms-1c69b87a656"
    },
    {
      id: 12,
      title: "social media",
      originalTag: "Social Media",
      date: "20th september 2020",
      blurb: "social media has abused the freedoms of the internet. It is terrorising our mental health, it is undermining our democracy and it manipulates our emotions in the pursuit of shareholder profits.",
      publication: "The Startup",
      url: "https://medium.com/swlh/social-media-threatens-the-nature-of-our-existence-95501bc366bc"
    },
    {
      id: 13,
      title: "internet sovereignty",
      originalTag: "Politics",
      date: "12th october 2020",
      blurb: "china and Russia have tarnished the definition of internet sovereignty with their totalitarian laws and bills, whilst the First Amendment has had ramifications in every corner of the world.",
      publication: "Digital Diplomacy",
      url: "https://medium.com/digital-diplomacy/internet-sovereignty-e2cb663337c2"
    }
  ];

  // Get unique consolidated tags
  const uniqueTags = [...new Set(articles.map(article => tagMapping[article.originalTag]))];

  // Filter articles based on selected filter
  const filteredArticles = selectedFilter === 'all' 
    ? articles 
    : articles.filter(article => tagMapping[article.originalTag] === selectedFilter);

  return (
    <div>
      <Header />

      <div className="line"></div>

      <br /><br />

      {/* SEO-Optimized Introduction */}
      <div className="writing-intro">
        <div className="writing-intro-container">
          <h1>Data Engineering & Betting Strategy Articles</h1>
          <p>
            Explore my writing on data engineering, football betting strategies, and technology insights. 
            From systematic betting models and value betting guides to data engineering career advice and 
            algorithmic ethics, discover practical insights backed by data science and real-world experience.
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-container">
          <button 
            className={`filter-button ${selectedFilter === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedFilter('all')}
          >
            All
          </button>
          {uniqueTags.map(tag => (
            <button 
              key={tag}
              className={`filter-button ${selectedFilter === tag ? 'active' : ''}`}
              onClick={() => setSelectedFilter(tag)}
            >
              {tag.charAt(0).toUpperCase() + tag.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="thesis_blocks_container">
        <div className="thesis_blocks">
          {filteredArticles.map(article => (
            <div className="thesis_block" key={article.id}>
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                <div className="thesis_block_header">
                  <div className="thesis_block_title">{article.title}</div>
                  <div className="thesis_block_meta">
                    <span className="thesis_block_category">
                      {tagMapping[article.originalTag].toUpperCase()}
                    </span>
                    <span className="thesis_block_readtime">{article.date}</span>
                  </div>
                </div>
                <div className="thesis_block_content">
                  <div className="thesis_block_blurb">{article.blurb}</div>
                </div>
                <div className="thesis_block_footer">
                  <span className="thesis_block_wordcount">{article.publication}</span>
                  <span className="thesis_block_readmore">Read More</span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      <br />
      <br />

      <div className="featured-section">
        <div className="featured-title">Code & Writing Featured In</div>
        <div className="featured-subtitle">Proud to have my work published by these respected platforms</div>
        
        <div className="featured-logos">
          <div className="featured-logo">
            <a href="https://python.plainenglish.io/python-betting-model-for-six-football-leagues-11b6ccd8cd54" target="_blank" rel="noopener noreferrer">
              <img src="/images/pythonplainenglish.png" alt="Python in Plain English - Python betting model for six football leagues by Liam Hartley" />
            </a>
          </div>
          
          <div className="featured-logo">
            <a href="https://medium.datadriveninvestor.com/high-frequency-crypto-trading-q1-results-5b208212d455" target="_blank" rel="noopener noreferrer">
              <img src="/images/datadriveninvestor.png" alt="DataDrivenInvestor - High frequency crypto trading Q1 results by Liam Hartley" />
            </a>
          </div>
          
          <div className="featured-logo">
            <a href="https://medium.com/swlh/the-ethics-of-algorithms-1c69b87a656" target="_blank" rel="noopener noreferrer">
              <img src="/images/thestartup.png" alt="The Startup - The ethics of algorithms by Liam Hartley" />
            </a>
          </div>
          
          <div className="featured-logo">
            <a href="https://medium.com/digital-diplomacy/internet-sovereignty-e2cb663337c2" target="_blank" rel="noopener noreferrer">
              <img src="/images/digitaldiplomacy.png" alt="Digital Diplomacy - Internet sovereignty by Liam Hartley" />
            </a>
          </div>
        </div>
      </div>

      <div className='about_header'>
        <p>
          the pen is mightier than the sword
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
    </div>
  );
}

export default Writing;
