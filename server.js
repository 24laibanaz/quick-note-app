const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

let notes = [];

app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.post('/api/notes', (req, res) => {
  const note = { id: Date.now(), text: req.body.text, date: new Date().toLocaleString() };
  notes.push(note);
  res.json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  notes = notes.filter(n => n.id != req.params.id);
  res.json({ ok: true });
});

app.listen(PORT, () => console.log('Running on ' + PORT));
module.exports = app;
