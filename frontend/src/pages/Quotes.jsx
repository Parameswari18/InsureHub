import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { inr, errMsg } from '../api.js';
import Stepper from '../components/Stepper.jsx';

export default function Quotes() {
  const { quoteId } = useParams();
  const nav = useNavigate();
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState('');
  const [sort, setSort] = useState('price');
  const [picked, setPicked] = useState({}); // { insurerId: ['zeroDep', ...] }

  useEffect(() => { api.get(`/quotes/${quoteId}`).then((r) => setQuote(r.data)).catch((e) => setError(errMsg(e))); }, [quoteId]);

  const list = useMemo(() => {
    if (!quote) return [];
    const withTotal = quote.results.map((r) => {
      const sel = picked[r.insurerId] || [];
      const addOn = r.addOns.filter((a) => sel.includes(a.key)).reduce((s, a) => s + a.price, 0);
      const net = r.base + addOn;
      return { ...r, sel, total: net + Math.round(net * r.gstRate) };
    });
    return withTotal.sort((a, b) => (sort === 'price' ? a.total - b.total : sort === 'claims' ? b.csr - a.csr : b.idv - a.idv));
  }, [quote, picked, sort]);

  const toggle = (id, key) => setPicked((p) => {
    const cur = p[id] || [];
    return { ...p, [id]: cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key] };
  });

  if (error) return <div className="container"><div className="alert">{error}</div></div>;
  if (!quote) return <div className="container center">Loading plans…</div>;
  const v = quote.vehicle;

  return (
    <main className="container">
      <Stepper current={1} />
      <div className="summary">
        <div><b>{v.make} {v.model}</b><small>{v.type.toUpperCase()} · {v.cc} cc · {v.regYear} · NCB {v.ncb}%</small></div>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="price">Sort: Lowest price</option>
          <option value="claims">Sort: Claim settlement</option>
          <option value="idv">Sort: Highest IDV</option>
        </select>
      </div>

      {list.map((q, i) => (
        <div className="plan" key={q.insurerId} style={{ '--brand': q.color }}>
          <div className="plan-head">
            <div className="brand-logo">{q.name.split(' ').map((w) => w[0]).join('').slice(0, 3)}</div>
            <div>
              <h3>{q.name} {i === 0 && sort === 'price' && <span className="tag">Best Price</span>}</h3>
              <small>⭐ {q.csr}% claims settled · 🔧 {q.garages.toLocaleString()} cashless garages</small>
            </div>
            <div className="price"><small>Total premium</small><strong>{inr(q.total)}</strong><small>IDV {inr(q.idv)}</small></div>
          </div>
          <div className="addons">
            {q.addOns.map((a) => (
              <label key={a.key} className={q.sel.includes(a.key) ? 'chip on' : 'chip'}>
                <input type="checkbox" checked={q.sel.includes(a.key)} onChange={() => toggle(q.insurerId, a.key)} />
                {a.label} +{inr(a.price)}
              </label>
            ))}
            <button className="btn" onClick={() => nav(`/proposal/${quoteId}/${q.insurerId}?addons=${q.sel.join(',')}`)}>Buy Now</button>
          </div>
        </div>
      ))}
    </main>
  );
}
