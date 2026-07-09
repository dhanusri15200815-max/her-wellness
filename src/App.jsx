import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CycleTracker from './pages/CycleTracker';
import MentalWellness from './pages/MentalWellness';
import MaternalCare from './pages/MaternalCare';
import Fitness from './pages/Fitness';
import HealthInfo from './pages/HealthInfo';
import { WellnessProvider } from './context/WellnessContext';

function App() {
  return (
    <WellnessProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/cycle" element={<CycleTracker />} />
            <Route path="/mental" element={<MentalWellness />} />
            <Route path="/maternal" element={<MaternalCare />} />
            <Route path="/fitness" element={<Fitness />} />
            <Route path="/info" element={<HealthInfo />} />
          </Routes>
        </Layout>
      </Router>
    </WellnessProvider>
  );
}

export default App;
