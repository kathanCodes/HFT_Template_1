import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import DataDashboard from './components/DataDashboard';
import Infrastructure from './components/Infrastructure';
import Hardware from './components/Hardware';
import Research from './components/Research';
import Team from './components/Team';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import './App.css';

function App() {
  const [bootComplete, setBootComplete] = useState(false);

  return (
    <div className="app-container">
      {!bootComplete && <Preloader onComplete={() => setBootComplete(true)} />}
      <Navigation />
      <main className="content-layer">
        <Hero bootComplete={bootComplete} />
        <ValueProps />
        <DataDashboard />
        <Infrastructure />
        <Hardware />
        <Research />
        <Team />
      </main>
      <Footer />
    </div>
  );
}

export default App;
