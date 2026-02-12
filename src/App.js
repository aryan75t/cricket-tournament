import React from 'react';
import './App.css';
import Hero from './components/Hero';
import Registration from './components/Registration';
import Prizes from './components/Prizes';
import Commentators from './components/Commentators';
import Rules from './components/Rules';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';

function App() {
  return (
    <div className="App">
      <Hero />
      <Registration />
      <Prizes />
      <Contact />
      <Rules />
      <Commentators />
      <Footer />
      <FloatingElements />
    </div>
  );
}

export default App;
