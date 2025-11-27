const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const port = 3000;

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

app.options('/chat', cors());

app.use(bodyParser.json());

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  let reply;

  if (/blue eyes/i.test(userMessage)) {
    reply = "Blue eyes often harmonize well with Summer or Spring palettes, depending on the rest of your coloring.";
  } else {
    reply = "Sorry, I’ll need a bit more information to answer that one.";
  }

  res.json({ reply });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
