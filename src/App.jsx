import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Discography from './components/Discography';
import TourDates from './components/TourDates';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <About />
      <Discography />
      <TourDates />
      <Footer />
    </div>
  );
}

export default App;
