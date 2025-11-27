const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
console.log("OpenAI key loaded:", process.env.OPENAI_API_KEY ? "✅" : "❌");


const app = express();
const port = 4000;

// Global CORS (no OPTIONS in methods list)
app.use(cors({
  origin: "*",                 // or "http://127.0.0.1:5500"
  methods: ["GET", "POST"],    // don't list "OPTIONS" here
  allowedHeaders: ["Content-Type"]
}));

// Handle preflight for /chat ONLY (no "*" pattern)
app.options("/chat", cors());

app.use(express.json());

const { OpenAI } = require("openai");
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message || "";

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are Dr. Colorman, a friendly and knowledgeable assistant who answers questions clearly and helpfully." },
        { role: "user", content: userMessage }
      ]
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error("OpenAI error:", error);
    res.status(500).json({ reply: "Sorry, I couldn’t reach my color theory database." });
  }
});


console.log("Preparing to start server...");

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
