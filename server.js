import express from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

// 导入mock数据
import { streamers } from './src/data/streamers.js';
import { tournaments } from './src/data/tournaments.js';

// API路由
app.get('/api/streamers', (req, res) => {
  res.json(streamers);
});

app.get('/api/streamers/:id', (req, res) => {
  const { id } = req.params;
  const streamer = streamers.find(s => s.id === parseInt(id));
  if (streamer) {
    res.json(streamer);
  } else {
    res.status(404).json({ message: 'Streamer not found' });
  }
});

app.get('/api/tournaments', (req, res) => {
  res.json(tournaments);
});

app.get('/api/tournaments/:id', (req, res) => {
  const { id } = req.params;
  const tournament = tournaments.find(t => t.id === parseInt(id));
  if (tournament) {
    res.json(tournament);
  } else {
    res.status(404).json({ message: 'Tournament not found' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
