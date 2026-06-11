const express = require('express');
const path = require('path');
const { talks, lunchBreak } = require('./data');

const app = express();
const port = 3000;

// Serve static files (including index.html, style.css, script.js)
app.use(express.static(path.join(__dirname)));

// API endpoint to get all talks or filtered by category
app.get('/api/talks', (req, res) => {
  const { category } = req.query;
  let filteredTalks = [...talks]; // Create a mutable copy

  if (category) {
    filteredTalks = filteredTalks.filter(talk =>
      talk.category && talk.category.some(cat => cat.toLowerCase().includes(category.toLowerCase()))
    );
  }

  // Insert lunch break into the schedule
  const fullSchedule = [];
  let talkIndex = 0;
  for (let i = 0; i < filteredTalks.length + 1; i++) { // Loop enough times to insert lunch
      if (talkIndex < 3 && talkIndex < filteredTalks.length) {
          fullSchedule.push(filteredTalks[talkIndex]);
          talkIndex++;
      } else if (i === 3) { // After the 3rd talk
          fullSchedule.push(lunchBreak);
      } else if (talkIndex < filteredTalks.length) {
          fullSchedule.push(filteredTalks[talkIndex]);
          talkIndex++;
      }
  }


  res.json(fullSchedule);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
