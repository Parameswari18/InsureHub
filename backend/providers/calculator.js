const GST = 0.18;
const DEPRECIATION = [0.05, 0.15, 0.20, 0.30, 0.40, 0.50]; // age 0..5+

const thirdParty = (type, cc) => {
  if (type === 'bike') return cc <= 75 ? 538 : cc <= 150 ? 714 : cc <= 350 ? 1366 : 2804;
  return cc <= 1000 ? 2094 : cc <= 1500 ? 3416 : 7897;
};

const ADDONS = {
  zeroDep: { label: 'Zero Depreciation', pct: 0.0035 },
  engine: { label: 'Engine Protect', pct: 0.0012 },
  consumables: { label: 'Consumables Cover', pct: 0.0008 },
  rsa: { label: 'Roadside Assistance', flat: 349 }
};

function calculate(vehicle, ins) {
  const age = Math.max(0, new Date().getFullYear() - Number(vehicle.regYear));
  const dep = DEPRECIATION[Math.min(age, 5)];
  const idv = Math.round(Number(vehicle.exShowroom) * (1 - dep) * ins.idvFactor);
  const od = Math.round(idv * ins.rate * (vehicle.type === 'bike' ? 0.9 : 1));
  const ncbDiscount = Math.round(od * (Number(vehicle.ncb || 0) / 100));
  const tp = thirdParty(vehicle.type, Number(vehicle.cc));
  const addOns = Object.entries(ADDONS).map(([key, a]) => ({
    key, label: a.label,
    price: Math.round(a.flat ? a.flat : idv * a.pct * ins.addOnFactor)
  }));
  const base = od - ncbDiscount + tp;
  return { idv, od, ncbDiscount, tp, base, addOns, gstRate: GST };
}

function totals(breakdown, selected = []) {
  const addOnTotal = breakdown.addOns.filter(a => selected.includes(a.key)).reduce((s, a) => s + a.price, 0);
  const net = breakdown.base + addOnTotal;
  const gst = Math.round(net * GST);
  return { od: breakdown.od, tp: breakdown.tp, ncbDiscount: breakdown.ncbDiscount, addOns: addOnTotal, gst, total: net + gst };
}

module.exports = { calculate, totals };
