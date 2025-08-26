import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import SocialIcons from './SocialIcons';

function Home() {
  return (
    <div>
      <Header />

      <div className="line"></div>

      <br />

      <div className="index_image">
        <img src="/images/tower_bridge_golden.png" alt="Tower Bridge with the Shard behind, Central London, shot from st katherines docks" className="responsive" />
      </div>

      <div className='about_header'>
        <p>
          "i think you find the answers inside you" - kota the friend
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
        <p style={{color: 'rgb(210,210,210)'}}>&#169; 1994 liam hartley ltd - all rights reserved</p>
      </div>
    </div>
  );
}

export default Home;
