const express = require('express');
const app = express();
const PORT = 3001;

app.use(express.json());

app.get('/pnl', (req, res) => {
  res.json({ pnl: 123.45, account: req.query.account });
});

app.get('/position_stats', (req, res) => {
  res.json([{ symbol: 'UTX', openInterest: 1000, long: 600, short: 400 }]);
});

app.get('/tokens', (req, res) => {
  res.json([
    { symbol: 'UTX', address: '0x123', isStable: false },
    { symbol: 'USDT', address: '0x456', isStable: true }
  ]);
});

app.get('/daily_volume', (req, res) => {
  res.json({ volume: 100000 });
});

app.get('/total_volume', (req, res) => {
  res.json({ totalVolume: 1000000 });
});

app.get('/fees_summary', (req, res) => {
  res.json([{ chainId: 1, totalFees: 1234.56 }]);
});

app.get('/user_stats', (req, res) => {
  res.json([{ totalUniqueUsers: 42 }]);
});

app.get('/actions', (req, res) => {
  res.json([
    { id: 1, data: { timestamp: Date.now(), blockNumber: 123, action: 'swap' } }
  ]);
});

app.get('/prices', (req, res) => {
  res.json({ '0x123': 1.23, '0x456': 1.0 });
});

app.get('/caps', (req, res) => {
  res.json([{ id: 'UTX', data: { cap: 10000 } }]);
});

app.get('/ui_version', (req, res) => {
  res.send('1.0.0');
});

app.listen(PORT, () => {
  console.log(`Mock backend listening on port ${PORT}`);
}); 