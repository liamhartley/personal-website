import React from 'react';
import { Link } from 'react-router-dom';

function BettingGuide() {
  return (
    <div>
      <div className="header">
        <p><Link to="/">liam hartley</Link></p>
      </div>

      <div className="parent_navigation">
        <div className="navigation">
          <Link to="/about">about</Link>
          <a href="https://www.upwork.com/freelancers/~01d6f301ae7cd664a3" target="_blank" rel="noopener noreferrer">hire me</a>
          <a href="http://medium.com/@liamjhartley" target="_blank" rel="noopener noreferrer">medium</a>
          <Link to="/football">systematic sports</Link>
          <a href="https://www.youtube.com/user/LiamJoeHartley" target="_blank" rel="noopener noreferrer">youtube</a>
        </div>
      </div>

      <div className="line"></div>
      <br /><br />

      <div className='about_header'>
        <p>
          <b>please gamble responsibly</b>
        </p>
      </div>

      <div className='about_header'>
        <p>
          <b>recommended betting strategy</b><br />
          track your profit or losses as you bet<br />
          use the kelly criterion to weight your bets across each game<br />
          do not use accumulator bets in order to reduce risk<br />
          never bet more than you can afford to lose<br />
        </p>
      </div>

      <div className='about_header'>
        <p>
          <b>glossary of terms</b>
        </p>
      </div>

      <div className="glossary_table">
        <table className="glossary_table">
          <tr>
            <td><b>a value bet</b></td>
            <td>a bet whereby the outcome is more likely than the bookies odds imply</td>
          </tr>
          <tr>
            <td><b>O0_5, O1_5..</b></td>
            <td>"over 0.5 goals", "over 1.5 goals" etc. aka "1 or more goals" and "2 or more goals" respectively</td>
          </tr>
          <tr>
            <td><b>U0_5, U1_5..</b></td>
            <td>"under 0.5 goals", "under 1.5 goals" etc. aka "no goals" and "1 or less goals" respectively</td>
          </tr>
          <tr>
            <td><b>BTTS_Y</b></td>
            <td>both teams to score</td>
          </tr>
          <tr>
            <td><b>BTTS_N</b></td>
            <td>neither team to score</td>
          </tr>
          <tr>
            <td><b>draw no bet</b></td>
            <td>team to win or your stake is returned in the case of a draw</td>
          </tr>
          <tr>
            <td><b>1X</b></td>
            <td>home wins or draw (double chance markets)</td>
          </tr>
          <tr>
            <td><b>12</b></td>
            <td>home or away win (double chance markets)</td>
          </tr>
          <tr>
            <td><b>X2</b></td>
            <td>away wins or draw (double chance markets)</td>
          </tr>
          <tr>
            <td><b>alpha (%)</b></td>
            <td>the % difference between the algorithm's odds and the bookmakers odds</td>
          </tr>
          <tr>
            <td><b><a href="https://en.wikipedia.org/wiki/Kelly_criterion">kelly criterion</a></b></td>
            <td>mathematically proven method to almost guarantee wealth in the long run by assigning x% of your total bank roll to each bet</td>
          </tr>
          <tr>
            <td><b>calc prob (%)</b></td>
            <td>the algorithms calculated probability of that outcome</td>
          </tr>
          <tr>
            <td><b>bookies odds</b></td>
            <td>best odds offered by a bookmaker for that outcome in decimal format</td>
          </tr>
        </table>
      </div>
      <br />

      <div className='about_header'>
        <p>
          <b>the most profitable method is to use human judgement along with algorithmic advice</b>
        </p>
      </div>
      <br /><br /><br />

      <div className="parent_navigation">
        <div className="navigation">
          <a href="reports/epl/report">premier league</a>
          <a href="reports/bundesliga/report">bundesliga</a>
          <a href="reports/laliga/report">la liga</a>
          <a href="reports/seriea/report">serie a</a>
          <a href="reports/ligue1/report">ligue 1</a>
        </div>
      </div>

      <br /><br />

      <div className="line"></div>

      <div className="about_header">
        <p style={{color: 'rgb(210,210,210)'}}>&#169; 2023 liam hartley - all rights reserved</p>
      </div>
    </div>
  );
}

export default BettingGuide;
