const axios = require('axios');
const insurers = require('./insurers');
const { calculate } = require('./calculator');

// Per-insurer adapter. In "live" mode each insurer's REST/SOAP endpoint is called with Axios
// and the response is mapped into the same shape the UI understands.
async function fetchQuote(ins, vehicle) {
  if (process.env.PROVIDER_MODE === 'live' && process.env[`${ins.code}_API_URL`]) {
    try {
      const { data } = await axios.post(process.env[`${ins.code}_API_URL`], vehicle, {
        headers: { Authorization: `Bearer ${process.env[`${ins.code}_API_KEY`]}` },
        timeout: 8000
      });
      return { ...calculate(vehicle, ins), idv: data.idv, base: data.netPremium };
    } catch (err) {
      console.error(`[${ins.name}] live API failed, falling back:`, err.message);
    }
  }
  return calculate(vehicle, ins);
}

async function getAllQuotes(vehicle) {
  const settled = await Promise.allSettled(insurers.map(async (ins) => ({
    insurerId: ins.id, name: ins.name, color: ins.color, csr: ins.csr, garages: ins.garages,
    ...(await fetchQuote(ins, vehicle))
  })));
  return settled.filter(r => r.status === 'fulfilled').map(r => r.value);
}

module.exports = { getAllQuotes, insurers };
