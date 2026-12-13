import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { inr, errMsg } from '../api.js';
import Stepper from '../components/Stepper.jsx';

export default function Payment() {
  const { policyId } = useParams();
  const nav = useNavigate();
  const [p, setP] = useState(null);
  const [method, setMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [card, setCard] = useState({ cardNumber: '', name: '', expiry: '', cvv: '' });
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    api.get(`/policies/${policyId}`).then((r) => {
      if (r.data.status === 'ACTIVE') nav(`/policy/${policyId}`, { replace: true });
      setP(r.data);
    }).catch((e) => setError(errMsg(e)));
  }, [policyId, nav]);

  const pay = async (e) => {
    e.preventDefault(); setError(''); setPaying(true);
    try {
      await api.post(`/payments/${policyId}/pay`, { method, upiId, cardNumber: card.cardNumber });
      nav(`/policy/${policyId}`);
    } catch (err) { setError(errMsg(err)); } finally { setPaying(false); }
  };

  if (!p) return <div className="container center">{error || 'Loading…'}</div>;
  return (
    <main className="container narrow">
      <Stepper current={3} />
      <div className="card">
        <div className="pay-amount" style={{ '--brand': p.insurerColor }}>
          <small>Pay to {p.insurerName}</small><strong>{inr(p.premium.total)}</strong>
          <small>{p.vehicle.make} {p.vehicle.model}</small>
        </div>
        <div className="toggle">
          {[['upi', '📱 UPI'], ['card', '💳 Card'], ['netbanking', '🏦 Net Banking']].map(([k, l]) => (
            <button type="button" key={k} className={method === k ? 'on' : ''} onClick={() => setMethod(k)}>{l}</button>
          ))}
        </div>
        <form onSubmit={pay}>
          {method === 'upi' && <label>UPI ID<input required value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="name@okhdfcbank" /></label>}
          {method === 'card' && (
            <div className="grid">
              <label className="span2">Card Number<input required maxLength={19} value={card.cardNumber} onChange={(e) => setCard({ ...card, cardNumber: e.target.value })} placeholder="4111 1111 1111 1111" /></label>
              <label>Name on Card<input required value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} /></label>
              <label>Expiry<input required placeholder="MM/YY" maxLength={5} value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} /></label>
              <label>CVV<input required type="password" maxLength={3} value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value })} /></label>
            </div>
          )}
          {method === 'netbanking' && <p className="muted">You will be redirected to your bank (simulated in demo mode).</p>}
          {error && <div className="alert">{error}</div>}
          <button className="btn big" disabled={paying}>{paying ? 'Processing payment…' : `Pay ${inr(p.premium.total)}`}</button>
          <p className="muted small">Demo tip: a card number ending in 0000 simulates a failed payment.</p>
        </form>
      </div>
    </main>
  );
}
