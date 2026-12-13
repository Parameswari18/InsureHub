import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Quotes from './pages/Quotes.jsx';
import Proposal from './pages/Proposal.jsx';
import Payment from './pages/Payment.jsx';
import PolicyView from './pages/PolicyView.jsx';
import Track from './pages/Track.jsx';

export default function App() {
  return (
    <>
      <header className="nav">
        <Link to="/" className="logo">🛡️ Insure<span>Hub</span></Link>
        <nav><Link to="/">Buy Insurance</Link><Link to="/track">Track Policy</Link></nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quotes/:quoteId" element={<Quotes />} />
        <Route path="/proposal/:quoteId/:insurerId" element={<Proposal />} />
        <Route path="/payment/:policyId" element={<Payment />} />
        <Route path="/policy/:policyId" element={<PolicyView />} />
        <Route path="/track" element={<Track />} />
      </Routes>
      <footer className="footer">© {new Date().getFullYear()} InsureHub · Demo platform for portfolio use</footer>
    </>
  );
}
