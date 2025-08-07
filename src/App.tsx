import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CreateLST from './pages/CreateLST';
import Stake from './pages/Stake';
import Governance from './pages/Governance';

function App() {
  return (
    <Router>
      <div className="min-h-screen gradient-bg">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreateLST />} />
          <Route path="/stake" element={<Stake />} />
          <Route path="/governance" element={<Governance />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;