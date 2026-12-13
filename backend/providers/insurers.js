// 10 insurer configs. rate = Own Damage rate on IDV, idvFactor = IDV offered vs market value.
module.exports = [
  { id: 'hdfc-ergo', code: 'HDF', name: 'HDFC ERGO', color: '#c8102e', rate: 0.0301, idvFactor: 1.00, addOnFactor: 1.00, csr: 98.5, garages: 8600 },
  { id: 'icici-lombard', code: 'ICI', name: 'ICICI Lombard', color: '#f58220', rate: 0.0289, idvFactor: 0.99, addOnFactor: 1.05, csr: 97.8, garages: 7800 },
  { id: 'bajaj-allianz', code: 'BAJ', name: 'Bajaj Allianz', color: '#0066b3', rate: 0.0284, idvFactor: 1.01, addOnFactor: 0.95, csr: 98.1, garages: 6500 },
  { id: 'tata-aig', code: 'TAT', name: 'Tata AIG', color: '#1e3a8a', rate: 0.0276, idvFactor: 0.98, addOnFactor: 1.00, csr: 96.4, garages: 7500 },
  { id: 'new-india', code: 'NIA', name: 'New India Assurance', color: '#0f766e', rate: 0.0268, idvFactor: 0.97, addOnFactor: 0.90, csr: 95.2, garages: 5200 },
  { id: 'united-india', code: 'UIC', name: 'United India', color: '#7c3aed', rate: 0.0262, idvFactor: 0.97, addOnFactor: 0.92, csr: 94.1, garages: 4800 },
  { id: 'reliance-general', code: 'REL', name: 'Reliance General', color: '#2563eb', rate: 0.0279, idvFactor: 0.99, addOnFactor: 0.98, csr: 93.7, garages: 6000 },
  { id: 'sbi-general', code: 'SBI', name: 'SBI General', color: '#0ea5e9', rate: 0.0272, idvFactor: 0.98, addOnFactor: 0.97, csr: 96.9, garages: 5800 },
  { id: 'digit', code: 'DIG', name: 'Go Digit', color: '#d97706', rate: 0.0255, idvFactor: 1.02, addOnFactor: 0.93, csr: 97.1, garages: 5900 },
  { id: 'royal-sundaram', code: 'ROY', name: 'Royal Sundaram', color: '#be185d', rate: 0.0281, idvFactor: 1.00, addOnFactor: 1.02, csr: 95.8, garages: 4400 }
];
