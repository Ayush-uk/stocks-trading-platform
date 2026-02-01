import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './landing-page/home/Homepage';
import Signup from './landing-page/signup/signup';
import Login from './landing-page/Login';
import Product from './landing-page/Product';
import PricingPage from './landing-page/PricingPage';
import Support from './landing-page/Support';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product" element={<Product />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </Router>
  );
}

export default App;
