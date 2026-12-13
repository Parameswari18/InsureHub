const PDFDocument = require('pdfkit');
const inr = (n) => 'Rs. ' + Number(n || 0).toLocaleString('en-IN');
const fmt = (d) => new Date(d).toLocaleDateString('en-IN');

module.exports = (p, res) => {
  const doc = new PDFDocument({ margin: 40, size: 'A4' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${p.policyNumber}.pdf"`);
  doc.pipe(res);

  doc.rect(0, 0, 595, 110).fill(p.insurerColor || '#5b21b6');
  doc.fillColor('#fff').fontSize(26).text(p.insurerName, 40, 32);
  doc.fontSize(12).text('Motor Insurance - Policy Schedule', 40, 68);

  let y = 135;
  const section = (t) => { doc.rect(40, y, 515, 24).fill('#eef2ff'); doc.fillColor('#4c1d95').fontSize(12).text(t, 48, y + 6); y += 34; };
  const row = (k, v) => { doc.fontSize(10).fillColor('#6b7280').text(k, 48, y); doc.fontSize(11).fillColor('#111827').text(String(v ?? '-'), 230, y); y += 21; };

  section('Policy Details');
  row('Policy Number', p.policyNumber);
  row('Status', p.status);
  row('Policy Period', `${fmt(p.startDate)}  to  ${fmt(p.endDate)}`);
  row('Issued On', fmt(p.payment?.paidAt || p.updatedAt));
  y += 6; section('Insured / Proposer');
  row('Name', p.customer.name); row('Mobile', p.customer.mobile); row('Email', p.customer.email);
  row('Address', `${p.customer.address || ''} ${p.customer.pincode || ''}`);
  y += 6; section('Vehicle Details');
  row('Vehicle', `${p.vehicle.make} ${p.vehicle.model} (${p.vehicle.type})`);
  row('Reg. No / Year', `${p.vehicle.regNo || 'NEW'} / ${p.vehicle.regYear}`);
  row('Chassis / Engine No', `${p.vehicle.chassisNo} / ${p.vehicle.engineNo}`);
  row('IDV', inr(p.vehicle.idv));
  row('Add-ons', p.addOns.length ? p.addOns.join(', ') : 'None');
  y += 6; section('Premium Breakup');
  row('Own Damage', inr(p.premium.od)); row('NCB Discount', '- ' + inr(p.premium.ncbDiscount));
  row('Third Party', inr(p.premium.tp)); row('Add-ons', inr(p.premium.addOns));
  row('GST (18%)', inr(p.premium.gst));
  doc.fontSize(13).fillColor('#4c1d95').text('Total Premium Paid', 48, y + 4).text(inr(p.premium.total), 230, y + 4);
  y += 40; section('Nominee');
  row('Name / Relation', `${p.nominee.name} (${p.nominee.relation}), age ${p.nominee.age}`);
  doc.fontSize(8).fillColor('#9ca3af').text('This is a system generated demo policy document created for portfolio purposes.', 40, 790);
  doc.end();
};
