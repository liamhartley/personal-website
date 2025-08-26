import React from 'react';
import { Link } from 'react-router-dom';

function HireMe() {
  return (
    <div>
      <div className="header">
        <p><Link to="/">liam hartley</Link></p>
      </div>

      <div className="parent_navigation">
        <div className="navigation">
          <Link to="/about">about</Link>
          <Link to="/hireme"><u>hire me</u></Link>
          <a href="http://medium.com/@liamjhartley" target="_blank" rel="noopener noreferrer">medium</a>
          <Link to="/football">systematic sports</Link>
          <a href="https://www.tiktok.com/@liamhartley.co.uk" target="_blank" rel="noopener noreferrer">tiktok</a>
          <a href="https://www.youtube.com/user/LiamJoeHartley" target="_blank" rel="noopener noreferrer">youtube</a>
        </div>
      </div>
      <div className="line">&nbsp;</div>

      <br /><br />

      <div className="index_image">
        <img src="/images/liam_hartley_roof.png"
             alt="Liam Hartley on top of the Schroders office with his laptop in central London"
             className="responsive" />
      </div>

      <div className="about_header">
        <p>
          <b><u><a href="mailto:liamjhartley@protonmail.com">hire me</a></u></b>
          <br /><br />
          i am a full-stack data engineering, cloud architect and infrastructure as code consultant
          <br />
          with five years of experience building and managing enterprise to start up sized:
        </p>

        <ul>
          <li>etl pipelines</li>
          <li>cloud infrastructure</li>
          <li>data warehouses</li>
          <li>data lakes</li>
          <li>data models</li>
          <li>ad-hoc scripts</li>
        </ul>
        <p><b>using:</b></p>
        <ul>
          <li>sql</li>
          <li>aws</li>
          <li>bash</li>
          <li>python</li>
          <li>terraform</li>
          <li>snowflake</li>
        </ul>
      </div>

      <br />

      <div className='about_list_box'>
        <div className="thesis_block">
          <a href="mailto: liamjhartley@protonmail.com">
            <p className="blurb">
              click here to contact me with a project spec to discuss timelines and rates</p>
          </a>
        </div>
        <br /><br /><br />
        <a href="https://www.linkedin.com/in/liamjhartley/" target="_blank" rel="noopener noreferrer">linkedin</a>
        <br /><br /><br />
        <a href="https://github.com/liamhartley/" target="_blank" rel="noopener noreferrer">github</a>
      </div>

      <div className="about_header">
        <p>
          <b>accreditations:</b>
        </p>
        <ul>
          <li>aws associate solutions architect</li>
          <li>msci physics degree</li>
          <li>bcs business analyst</li>
          <li>certified safe agilest</li>
          <li>cfa level 1</li>
        </ul>
      </div>

      <br /><br />

      <div className='about_header'>
        <p><b>
          code and writing featured in:
        </b></p>
      </div>

      <div className="medium_image">
        <a href="https://python.plainenglish.io/python-betting-model-for-six-football-leagues-11b6ccd8cd54" target="_blank" rel="noopener noreferrer">
          <img src="/images/pythonplainenglish.png"
               alt="python in plain english - python betting model for six football leagues by liam hartley"
               className="responsive" />
        </a>
      </div>
      <div className="medium_image">
        <a href="https://medium.datadriveninvestor.com/high-frequency-crypto-trading-q1-results-5b208212d455"
           target="_blank" rel="noopener noreferrer">
          <img src="/images/datadriveninvestor.png"
               alt="datadriveninvestor - high frequency crypto trading q1 results by liam hartley" className="responsive" />
        </a>
      </div>
      <div className="medium_image">
        <a href="https://medium.com/swlh/the-ethics-of-algorithms-1c69b87a656" target="_blank" rel="noopener noreferrer">
          <img src="/images/thestartup.png" alt="the startup - the ethics of algorithms by Liam Hartley"
               className="responsive" />
        </a>
      </div>
      <div className="medium_image">
        <a href="https://medium.com/digital-diplomacy/internet-sovereignty-e2cb663337c2" target="_blank" rel="noopener noreferrer">
          <img src="/images/digitaldiplomacy.png"
               alt="digital diplomacy - internet sovereignty by Liam Hartley" className="responsive" />
        </a>
      </div>

      <br />
      <br />

      <div className='about_header'>
        <p>
          "independent yeah i get it standin' on my two feet" - kota the friend
        </p>
      </div>
      <br />
      <div className="line"></div>

      <div className="about_header">
        <p style={{color: 'rgb(210,210,210)'}}>&#169; 2022 liam hartley ltd - all rights reserved</p>
      </div>
    </div>
  );
}

export default HireMe;
