const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

const API_KEY = process.env.API_KEY;
const SECRET_KEY = process.env.SECRET_KEY;
const PUBLIC_KEY = process.env.PUBLIC_KEY;

const VTPASS_URL = 'https://sandbox.vtpass.com/api/pay';

app.get('/', (req, res) => {
  res.send('RC13 VTU Backend is Working!');
});

app.post('/buy-airtime', async (req, res) => {
  const { network, phone, amount } = req.body;
  const request_id = 'RC13' + Date.now();
  try {
    const response = await fetch(VTPASS_URL, {
      method: 'POST',
      headers: {
        'api-key': API_KEY,
        'secret-key': SECRET_KEY,
        'public-key': PUBLIC_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        request_id: request_id,
        serviceID: network,
        amount: amount,
        phone: phone
      })
    });
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.json({ error: 'Failed', details: error.message });
  }
});

app.listen(3000, () => console.log('RC13 Backend Running'));
