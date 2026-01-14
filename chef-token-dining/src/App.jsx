import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ChefDetail from './pages/ChefDetail';
import Portfolio from './pages/Portfolio';
import Redemption from './pages/Redemption';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chef/:id" element={<ChefDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/redemption" element={<Redemption />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
