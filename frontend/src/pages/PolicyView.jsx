import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { inr, errMsg } from '../api.js';
import Stepper from '../components/Stepper.jsx';

const d = (x) => new Date(x).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export function PolicyCard({ p }) {
  return (
    <div className="card policy" style={{ '--brand': p.insurerColor }}>
      <div className="policy-top">
        <div><small>{p.insurerName}</small><h2>{p.policyNumber}</h2></div>
        <span className={'status ' + p.status}>{p.status.replace('_', ' ')}</span>
      </div>
      <div className="grid info">
        <Info k="Insured" v={p.customer.name} /><Info k="Vehicle" v={`${p.vehicle.make} ${p.vehicle.model}`} />
        <Info k="Reg. No" v={p.vehicle.regNo || 'NEW'} /><Info k="IDV" v={inr(p.vehicle.idv)} />
        <Info k="Valid From" v={p.startDate ? d(p.startDate) : '-'} /><Info k="Valid Till" v={p.endDate ? d(p.endDate) : '-'} />
        <Info k="Premium Paid" v={inr(p.premium.total)} /><Info k="Nominee" v={`${p.nominee.name} (${p.nominee.relation})`} />
      </div>
      {p.addOns.length > 0 && <p className="muted">Add-ons: {p.addOns.join(', ')}</p>}
      {p.status === 'ACTIVE' && <a className="btn big" href={`/api/policies/${p._id}/download`}>⬇ Download Policy PDF</a>}
    </div>
  );
}
const Info = ({ k, v }) => <div><small>{k}</small><b>{v}</b></div>;

export default function PolicyView() {
  const { policyId } = useParams();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.get(`/policies/${policyId}`).then((r) => setP(r.data)).catch((e) => setError(errMsg(e))); }, [policyId]);
  if (!p) return <div className="container center">{error || 'Loading…'}</div>;
  return (
    <main className="container narrow">
      <Stepper current={5} />
      {p.status === 'ACTIVE' && <div className="success">🎉 Payment successful! Your policy is now active.</div>}
      {p.status !== 'ACTIVE' && <div className="alert">Payment pending. <Link to={`/payment/${p._id}`}>Complete payment</Link></div>}
      <PolicyCard p={p} />
    </main>
  );
}
