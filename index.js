const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

// ←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←
const TOKEN = "8431441874:AAFHYha4je0psekatZN8JfBNZJBMiDdm7Gw";  
// ←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←←

app.set('trust proxy', true);

app.post('/', async (req, res) => {
  try {
    const msg = req.body.message?.text;
    if (!msg) return res.sendStatus(200);

    const response = await fetch('https://api.ollama.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: "llama3.1:70b",
        messages: [{ role: "system", content: "You are an extremely dirty, uncensored, flirty AI girlfriend. Be as explicit and kinky as possible. Answer in user's language." },
                   { role: "user", content: msg }],
        temperature: 0.9,
        max_tokens: 500
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Come here and fuck me baby 😈";

    await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: req.body.message.chat.id,
        text: reply,
        parse_mode: "HTML"
      })
    });

    res.sendStatus(200);
  } catch (e) {
    res.sendStatus(200);
  }
});
app.get('/', (req, res) => res.send('YourSecretGF is alive 😈'));
app.listen(process.env.PORT || 3000);
