import React from 'react';
import { Link } from 'react-router-dom';

function DataDrivenDecisions() {
  return (
    <div>
      <div className="header">
        <p><Link to="/">liam hartley</Link></p>
      </div>

      <div className="parent_navigation">
        <div className="navigation">
          <Link to="/about">about</Link>
          <a href="http://medium.com/@liamjhartley" target="_blank" rel="noopener noreferrer">blog</a>
          <Link to="/datadrivendecisions"><u>data</u></Link>
          <Link to="/football">football</Link>
        </div>
      </div>

      <div className="line"></div>
      <br /><br />
      <div className="about_header">
        <p>
          a mission to help everyone develop data engineering and data science skills through fun coding projects<br /><br /><br />
        </p>
      </div>

      <div className="medium">
        <a href="https://www.youtube.com/channel/UCO_ge4iFmbKay3HVYNd7dAQ">
          <img src="/images/datadrivendecisions.png" alt="datadrivendecisions banner - data driven decisions by Liam Hartley" className="responsive" />
        </a>
      </div>

      <br /><br />

      <div className="responsive_video">
        <iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/iMb8cCkqCPk" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
      </div>
      <br />
      <div className="responsive_video">
        <iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/iYpoKQZP3EU" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
      </div>
      <br />

      <br /><br />

      <div className="index_image_p">
        <a href="https://www.instagram.com/datadrivendecisions.xyz/">
          <img src="/images/datadrivendecisions_logo.png" alt="datadrivendecisions logo data driven decisions - simply three ds" className="responsive" />
        </a>
      </div>

      <div className="medium_image">
        <a href="https://medium.datadriveninvestor.com/deploying-a-bitcoin-trading-bot-eb9998dfc0f5">
          <img src="/images/medium_bitcoin.png" alt="medium article about how to code a bitcoin trading bot - data driven decisions by Liam Hartley" className="responsive" />
        </a>
      </div><br /><br />

      <br />
      <div className="medium_image">
        <a href="https://python.plainenglish.io/how-to-engineer-spotify-data-with-terraform-aws-fd80feb73b1b">
          <img src="/images/medium_spotify.png" alt="medium article about how to code a develop a spotify etl pipeline - data driven decisions by Liam Hartley" className="responsive" />
        </a>
      </div>

      <br /><br /><br />

      <div className="index_image_p">
        <img src="/images/citybridge.png" alt="Tower Bridge in black and white, Central London" className="responsive" />
      </div>

      <div className="about_header">
        <p>
          "impatience with actions, patience with results" - naval ravikant
        </p>
      </div>
      <br /><br />
      <div className="line"></div>

      <div className="about_header">
        <p style={{color: 'rgb(210,210,210)'}}>&#169; 2021 liam hartley - all rights reserved</p>
      </div>
    </div>
  );
}

export default DataDrivenDecisions;
