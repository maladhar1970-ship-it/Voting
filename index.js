const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let votes = {
  Alice: 0,
  Bob: 0,
  Charlie: 0
};

// Get all votes
app.get('/api/votes', (req, res) => {
  res.json(votes);
});

// Vote for a candidate
app.post('/api/vote', (req, res) => {
  const { candidate } = req.body;
  if (votes[candidate] !== undefined) {
    votes[candidate]++;
    res.json({ success: true, votes });
  } else {
    res.status(400).json({ success: false, message: "Invalid candidate" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
