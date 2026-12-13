import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errMsg } from '../api.js';
import Stepper from '../components/Stepper.jsx';

const MAKES = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Honda', 'Toyota', 'Kia', 'Royal Enfield', 'TVS', 'Bajaj', 'Hero'];
const NCB = [0, 20, 25, 35, 45, 50];
const YEARS = Array.from({ length: 16 }, (_, i) => new Date().getFullYear() - i);

export default function Home() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [f, setF] = useState({
    type: 'car', make: '', model: '', cc: '', regYear: YEARS[1], regNo: '', exShowroom: '', ncb: 0, city: '',
    name: '', mobile: '', email: ''
  });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const { type, make, model, cc, regYear, regNo, exShowroom, ncb, city, name, mobile, email } = f;
      const { data } = await api.post('/quotes', {
        vehicle: { type, make, model, cc: Number(cc), regYear: Number(regYear), regNo: regNo.toUpperCase(), exShowroom: Number(exShowroom), ncb: Number(ncb), city },
        customer: { name, mobile, email }
      });
      nav(`/quotes/${data._id}`);
    } catch (err) { setError(errMsg(err)); } finally { setLoading(false); }
  };

  return (
    <>
      <section className="hero">
        <h1>Drive Happy. <em>Insure Smart.</em></h1>
        <p>Compare plans from 10 top insurers, buy in minutes and download your policy instantly.</p>
        <div className="badges"><span>✔ 10 Insurers</span><span>✔ Instant Policy</span><span>✔ Cashless Garages</span></div>
      </section>

      <main className="container pull-up">
        <Stepper current={0} />
        <form className="card" onSubmit={submit}>
          <div className="toggle">
            {['car', 'bike'].map((t) => (
              <button type="button" key={t} className={f.type === t ? 'on' : ''} onClick={() => setF({ ...f, type: t })}>
                {t === 'car' ? '🚗 Car' : '🏍️ Bike'}
              </button>
            ))}
          </div>

          <h3>Vehicle details</h3>
          <div className="grid">
            <label>Make<input list="makes" required value={f.make} onChange={set('make')} placeholder="Hyundai" /></label>
            <datalist id="makes">{MAKES.map((m) => <option key={m} value={m} />)}</datalist>
            <label>Model & Variant<input required value={f.model} onChange={set('model')} placeholder="Creta SX" /></label>
            <label>Engine CC<input type="number" required value={f.cc} onChange={set('cc')} placeholder={f.type === 'car' ? '1497' : '150'} /></label>
            <label>Registration Year
              <select value={f.regYear} onChange={set('regYear')}>{YEARS.map((y) => <option key={y}>{y}</option>)}</select>
            </label>
            <label>Registration No.<input value={f.regNo} onChange={set('regNo')} placeholder="TN09AB1234" /></label>
            <label>Ex-showroom Price (₹)<input type="number" required value={f.exShowroom} onChange={set('exShowroom')} placeholder="1200000" /></label>
            <label>No Claim Bonus (%)
              <select value={f.ncb} onChange={set('ncb')}>{NCB.map((n) => <option key={n} value={n}>{n}%</option>)}</select>
            </label>
            <label>City<input required value={f.city} onChange={set('city')} placeholder="Chennai" /></label>
          </div>

          <h3>Your details</h3>
          <div className="grid">
            <label>Full Name<input required value={f.name} onChange={set('name')} /></label>
            <label>Mobile<input required maxLength={10} value={f.mobile} onChange={set('mobile')} placeholder="9876543210" /></label>
            <label>Email<input type="email" required value={f.email} onChange={set('email')} /></label>
          </div>

          {error && <div className="alert">{error}</div>}
          <button className="btn big" disabled={loading}>{loading ? 'Fetching best prices…' : 'View Plans →'}</button>
        </form>
      </main>
    </>
  );
}
