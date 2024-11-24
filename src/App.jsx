import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Amazon from './layouts/amazon';
import Home from './pages/Home';
import './App.css';
import Flipkart from './layouts/flipkart';
import Shopify from './layouts/shopify';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/amazon" element={<Amazon />} />
        <Route path="/flipkart" element={<Flipkart/>} />
        <Route path="/shopify" element={<Shopify/>} />
        
        
      </Routes>
    </Router>
  );
}

export default App;
