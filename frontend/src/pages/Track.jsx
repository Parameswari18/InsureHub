import { useState } from 'react';
import api, { errMsg } from '../api.js';
import { PolicyCard } from './PolicyView.jsx';

export default function Track() {
  const [q, setQ] = useState({ policyNumber: '', mobile: '' });
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  const search = async (e) => {
    e.preventDefault(); setError(''); setP(null);
    try { setP((await api.get('/policies/track/search', { params: q })).data); } catch (err) { setError(errMsg(err)); }
  };
  return (
    <main className="container narrow">
      <form className="card" onSubmit={search}>
        <h3>Track your policy</h3>
        <div className="grid">
          <label>Policy Number<input required value={q.policyNumber} onChange={(e) => setQ({ ...q, policyNumber: e.target.value })} /></label>
          <label>Registered Mobile<input required maxLength={10} value={q.mobile} onChange={(e) => setQ({ ...q, mobile: e.target.value })} /></label>
        </div>
        {error && <div className="alert">{error}</div>}
        <button className="btn big">Search</button>
      </form>
      {p && <PolicyCard p={p} />}
    </main>
  );
}
