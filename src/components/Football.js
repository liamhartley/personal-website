import React from 'react';
import { Link } from 'react-router-dom';

function Football() {
  return (
    <div>
      <div className="header">
        <p><Link to="/">liam hartley</Link></p>
      </div>

      <div className="parent_navigation">
        <div className="navigation">
          <Link to="/about">about</Link>
          <a href="https://www.upwork.com/freelancers/~01d6f301ae7cd664a3" target="_blank" rel="noopener noreferrer">hire me</a>
          <a href="https://medium.com/@liamjhartley" target="_blank" rel="noopener noreferrer">medium</a>
          <a href="https://www.systematicsports.co.uk" target="_blank" rel="noopener noreferrer">systematic sports</a>
          <a href="https://www.youtube.com/user/LiamJoeHartley" target="_blank" rel="noopener noreferrer">youtube</a>
        </div>
      </div>

      <div className="line"></div>

      <div className="about_header">
        <p>
          <u><b><a href="https://www.systematicsports.co.uk" target="_blank" rel="noopener noreferrer">systematic sports</a></b></u>
          <br /><br />
          by <a href="https://www.linkedin.com/in/liamjhartley/" target="_blank" rel="noopener noreferrer">
            <u>liam hartley</u></a> x <a href="https://www.linkedin.com/in/estephecorlin/" target="_blank" rel="noopener noreferrer"><u>estephe
            corlin</u></a>
          <br /><br />
          python algorithm generated predictions used to find value
          <br />
          all betting strategies are available via telegram
        </p>
      </div>

      <div className="about_list_box">
        <a href="https://t.me/systematicsports" target="_blank" rel="noopener noreferrer">
          telegram channel (free)
        </a><br /><br /><br /><br /><br />
        <a href="https://t.me/SystematicSports_bot" target="_blank" rel="noopener noreferrer">
          telegram channel (premium)
        </a><br /><br /><br />
        <a href="https://docs.google.com/spreadsheets/d/1dcw9GO5QcC0gO-2skYgk1CLseLRkbLiDqPSqbp5LVY0/edit?usp=sharing" target="_blank" rel="noopener noreferrer">
          algorithm performance 21/22
        </a><br /><br /><br />
        <Link to="/bettingguide">usage guide</Link>
      </div>

      <div className="thesis_blocks">
        <div className="thesis_block_no_outline">
          <form action="https://www.paypal.com/donate" method="post" target="_top">
            <input type="hidden" name="hosted_button_id" value="XPNHQFMRMQYUE" />
            <input type="image" src="https://www.paypalobjects.com/en_GB/i/btn/btn_donate_LG.gif" border="0" name="submit" title="PayPal - The safer, easier way to pay online!" alt="Donate with PayPal button" />
            <img alt="" border="0" src="https://www.paypal.com/en_GB/i/scr/pixel.gif" width="1" height="1" />
          </form>
        </div>
      </div>

      <div className="about_header">
        <p>
          <b>
            update 24th feb:
          </b>
          the latest content can now be found on our <a href="https://www.systematicsports.co.uk"><u>systematic sports website</u></a>
        </p>
      </div>

      <div className="thesis_blocks">
        <div className="thesis_block">
          <a href="https://liamjhartley.medium.com/accurately-predicting-football-with-python-sql-9353ad0e6856" target="_blank" rel="noopener noreferrer">
            <b>accurately predicting football with python & sql</b><br />
            <p className="wordcount">10th may 2022</p>
            <p className="blurb">building a complex data warehouse to predict outcomes in football</p>
            <p className="wordcount">1077 words</p>
          </a>
        </div>
      </div>

      <div className="thesis_blocks">
        <div className="thesis_block">
          <a href="https://liamjhartley.medium.com/python-betting-model-for-six-football-leagues-11b6ccd8cd54" target="_blank" rel="noopener noreferrer">
            <b>explainer: python football betting model for six leagues</b><br />
            <p className="wordcount">2nd january 2021</p>
            <p className="blurb">predicting outcomes in order to find value</p>
            <p className="wordcount">1834 words</p>
          </a>
        </div>
      </div>

      <br />
      <br />

      <div className="responsive_video">
        <iframe width="560" height="315" src="https://www.youtube.com/embed/MFYdwr5tL74" title="Football Betting Algorithm in Python Explained" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
      </div>

      <br />

      <div className="about_header">
        <p>
          "the most difficult thing in football is to score a goal" - pep guardiola
        </p>
      </div>

      <br /><br />

      <div className="line"></div>

      <div className="about_header">
        <p style={{color: 'rgb(210,210,210)'}}>&#169; 2023 <a href="https://www.systematicsports.co.uk"><u>systematic sports ltd</u></a> - all rights reserved</p>
      </div>
    </div>
  );
}

export default Football;
