const express = require('express');
const path = require('path');
const store = require('./lib/store');

const SEED = [
  { name: 'Oti Efo', email: 'oti_efo@example.com', password: 'password123', phone: '0712345678' },
  { name: 'Elijah Kobamo', email: 'elijah_kobamo@example.com', password: 'password456', phone: '0723456789' },
  { name: 'Miriam Ngugi', email: 'miriam_ngugi@example.com', password: 'password789', phone: '0734567890' },
];

const SEED_DEPOSITS = [
  { memberEmail: 'wanjiku@chamasave.co.ke', amount: 5000, method: 'M-Pesa' },
  { memberEmail: 'otieno@chamasave.co.ke', amount: 3000, method: 'cash' },
  { memberEmail: 'njoki@chamasave.co.ke', amount: 10000, method: 'bank' },
];

const SEED_LOANS = [
  { memberEmail: 'wanjiku@chamasave.co.ke', amount: 25000, reason: 'Agritech inputs', status: 'pending' },
  { memberEmail: 'otieno@chamasave.co.ke', amount: 50000, reason: 'School fees', status: 'approved' },
  { memberEmail: 'njoki@chamasave.co.ke', amount: 15000, reason: 'Emergency', status: 'rejected' },
];

const SEED_ENQUIRIES = [
  { name: 'Otieno Omondi', phone: '+254722987654', message: 'How can our group join ChamaSave?' },
  { name: 'Faith Wanjiku', phone: '+254711223344', message: 'What are the loan interest rates?' },
  { name: 'Peter Kamau', phone: '+254733445566', message: 'Can I open a SACCO account online?' },
];

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const usersCollection = store.collection('users');
const depositsCollection = store.collection('deposits');
const loansCollection = store.collection('loans');
const enquiriesCollection = store.collection('enquiries');

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    const user = await usersCollection.create({ name, email, password, phone });
    const { password: _, ...safe } = user;
    res.status(201).json(safe);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const users = await usersCollection.list();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const { password: _, ...safe } = user;
    res.json(safe);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const users = await usersCollection.list();
    const safeUsers = users.map(({ password, ...rest }) => rest);
    res.json(safeUsers);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await usersCollection.get(Number(req.params.id));
    if (!user) {
      return res.status(404).json({ error: 'Not found' });
    }
    const { password, ...safe } = user;
    res.json(safe);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const result = await usersCollection.remove(Number(req.params.id));
    if (!result) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/deposits', async (req, res) => {
  try {
    const { memberEmail, amount, method } = req.body;
    const deposit = await depositsCollection.create({ memberEmail, amount, method });
    res.status(201).json(deposit);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/deposits', async (req, res) => {
  try {
    const deposits = await depositsCollection.list();
    res.json(deposits);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/deposits/:id', async (req, res) => {
  try {
    const deposit = await depositsCollection.get(Number(req.params.id));
    if (!deposit) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.json(deposit);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/deposits/:id', async (req, res) => {
  try {
    const result = await depositsCollection.remove(Number(req.params.id));
    if (!result) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.post('/api/loans', async (req, res) => {
  try {
    const { memberEmail, amount, reason, status } = req.body;
    const loan = await loansCollection.create({ memberEmail, amount, reason, status: status || 'pending' });
    res.status(201).json(loan);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/loans', async (req, res) => {
  try {
    const loans = await loansCollection.list();
    res.json(loans);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.get('/api/loans/:id', async (req, res) => {
  try {
    const loan = await loansCollection.get(Number(req.params.id));
    if (!loan) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.json(loan);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.put('/api/loans/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const loan = await loansCollection.update(Number(req.params.id), { status });
    if (!loan) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.json(loan);
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

app.delete('/api/loans/:id', async (req, res) => {
  try {
    const result = await loansCollection.remove(Number(req.params.id));
    if (!result) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.status(204).send();
  } catch (e) {
    res.status(500).json({ error: 'internal error' });
  }
});

const PORT = process.env.PORT || 3000;

// [bera-platform] canonical routes — planned endpoints the generated server omitted,
// served here with canonical handlers on the app's own store. Only
// ABSENT routes are added; registered routes are never duplicated.
const __beraSafeRow = (row) => { if (!row || typeof row !== 'object' || Array.isArray(row)) return row; const copy = { ...row }; delete copy.password; return copy; };
const __beraCol_enquiries = store.collection('enquiries');
app.post('/api/enquiries', async (req, res) => { try { const row = await __beraCol_enquiries.create(req.body || {}); res.status(201).json(__beraSafeRow(row)); } catch (e) { res.status(500).json({ error: 'internal error' }); } })
app.get('/api/enquiries', async (req, res) => { try { const rows = await __beraCol_enquiries.list(); res.json(rows.map(__beraSafeRow)); } catch (e) { res.status(500).json({ error: 'internal error' }); } })
app.get('/api/enquiries/:id', async (req, res) => { try { const row = await __beraCol_enquiries.get(Number(req.params.id)); if (!row) return res.status(404).json({ error: 'not found' }); res.json(__beraSafeRow(row)); } catch (e) { res.status(500).json({ error: 'internal error' }); } })
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});