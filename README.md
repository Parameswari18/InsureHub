# InsureHub – Multi-Insurance Management & API Integration Platform (Motor)

MERN app: compare 10 insurers → proposal → payment → policy issue → PDF download → policy tracking.

## Run
```bash
# 1. MongoDB must be running locally (or put an Atlas URI in .env)
cd backend && cp .env.example .env && npm install && npm run dev      # http://localhost:5000
cd frontend && npm install && npm run dev                              # http://localhost:5173
```

## API (Postman)
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/quotes | body `{vehicle, customer}` → quotes from 10 insurers |
| GET | /api/quotes/:id | fetch saved quote |
| POST | /api/policies/proposal | body `{quoteId, insurerId, addOns, customer, vehicleExtra, nominee}` |
| POST | /api/payments/:policyId/pay | body `{method:'upi'\|'card', upiId, cardNumber}` → issues policy |
| GET | /api/policies/:id | policy details |
| GET | /api/policies/:id/download | policy PDF |
| GET | /api/policies/track/search?policyNumber=&mobile= | track policy |

Set `PROVIDER_MODE=live` and `<CODE>_API_URL` / `<CODE>_API_KEY` (e.g. HDF_API_URL) to call real insurer APIs via Axios.
