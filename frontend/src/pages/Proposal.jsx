import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import api, { inr, errMsg } from '../api.js';
import Stepper from '../components/Stepper.jsx';

export default function Proposal() {
  const { quoteId, insurerId } = useParams();
  const [sp] = useSearchParams();
  const addOns = (sp.get('addons') || '').split(',').filter(Boolean);
  const nav = useNavigate();
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [c, setC] = useState({ name: '', dob: '', address: '', pincode: '' });
  const [v, setV] = useState({ regNo: '', chassisNo: '', engineNo: '', prevInsurer: '' });
  const [n, setN] = useState({ name: '', relation: 'Spouse', age: '' });

  useEffect(() => {
    api.get(`/quotes/${quoteId}`).then((r) => {
      setQuote(r.data);
      setC((x) => ({ ...x, name: r.data.customer.name }));
      setV((x) => ({ ...x, regNo: r.data.vehicle.regNo || '' }));
    }).catch((e) => setError(errMsg(e)));
  }, [quoteId]);

  if (!quote) return <div className="container center">{error || 'Loading…'}</div>;
  const r = quote.results.find((x) => x.insurerId === insurerId);
  const addOnTotal = r.addOns.filter((a) => addOns.includes(a.key)).reduce((s, a) => s + a.price, 0);
  const net = r.base + addOnTotal;
  const total = net + Math.round(net * r.gstRate);

  const submit = async (e) => {
    e.preventDefault(); setError(''); setSaving(true);
    try {
      const { data } = await api.post('/policies/proposal', {
        quoteId, insurerId, addOns, customer: c, vehicleExtra: v, nominee: { ...n, age: Number(n.age) }
      });
      nav(`/payment/${data._id}`);
    } catch (err) { setError(errMsg(err)); } finally { setSaving(false); }
  };

  return (
    <main className="container two-col">
      <div>
        <Stepper current={2} />
        <form className="card" onSubmit={submit}>
          <h3>Proposer details</h3>
          <div className="grid">
            <label>Full Name<input required value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} /></label>
            <label>Date of Birth<input type="date" required value={c.dob} onChange={(e) => setC({ ...c, dob: e.target.value })} /></label>
            <label className="span2">Address<input required value={c.address} onChange={(e) => setC({ ...c, address: e.target.value })} /></label>
            <label>Pincode<input required maxLength={6} value={c.pincode} onChange={(e) => setC({ ...c, pincode: e.target.value })} /></label>
          </div>
          <h3>Vehicle details</h3>
          <div className="grid">
            <label>Registration No.<input value={v.regNo} onChange={(e) => setV({ ...v, regNo: e.target.value.toUpperCase() })} /></label>
            <label>Chassis No.<input required value={v.chassisNo} onChange={(e) => setV({ ...v, chassisNo: e.target.value.toUpperCase() })} /></label>
            <label>Engine No.<input required value={v.engineNo} onChange={(e) => setV({ ...v, engineNo: e.target.value.toUpperCase() })} /></label>
            <label>Previous Insurer<input value={v.prevInsurer} onChange={(e) => setV({ ...v, prevInsurer: e.target.value })} placeholder="Optional" /></label>
          </div>
          <h3>Nominee</h3>
          <div className="grid">
            <label>Nominee Name<input required value={n.name} onChange={(e) => setN({ ...n, name: e.target.value })} /></label>
            <label>Relation
              <select value={n.relation} onChange={(e) => setN({ ...n, relation: e.target.value })}>
                {['Spouse', 'Father', 'Mother', 'Son', 'Daughter', 'Sibling'].map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label>Age<input type="number" required value={n.age} onChange={(e) => setN({ ...n, age: e.target.value })} /></label>
          </div>
          {error && <div className="alert">{error}</div>}
          <button className="btn big" disabled={saving}>{saving ? 'Saving…' : 'Proceed to Payment →'}</button>
        </form>
      </div>

      <aside className="card sticky" style={{ '--brand': r.color }}>
        <div className="brand-logo">{r.name.split(' ').map((w) => w[0]).join('').slice(0, 3)}</div>
        <h3>{r.name}</h3>
        <Row k="IDV" v={inr(r.idv)} /><Row k="Own Damage" v={inr(r.od)} />
        <Row k="NCB Discount" v={'- ' + inr(r.ncbDiscount)} /><Row k="Third Party" v={inr(r.tp)} />
        <Row k="Add-ons" v={inr(addOnTotal)} /><Row k="GST (18%)" v={inr(Math.round(net * r.gstRate))} />
        <div className="total"><span>Total</span><b>{inr(total)}</b></div>
      </aside>
    </main>
  );
}
const Row = ({ k, v }) => <div className="row"><span>{k}</span><span>{v}</span></div>;
