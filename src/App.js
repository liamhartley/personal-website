import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Writing from './components/Writing';
import Football from './components/Football';
import HireMe from './components/HireMe';
import BettingGuide from './components/BettingGuide';
import DataDrivenDecisions from './components/DataDrivenDecisions';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/football" element={<Football />} />
          <Route path="/hireme" element={<HireMe />} />
          <Route path="/bettingguide" element={<BettingGuide />} />
          <Route path="/datadrivendecisions" element={<DataDrivenDecisions />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
