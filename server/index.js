import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const PORT = process.env.PORT || 5000;

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'openai/gpt-oss-120b';

const SYSTEM_PROMPT = `You are StyleSense AI, an expert fashion stylist. Based on the user's occasion, weather, mood, and person profile (gender/age category), suggest a complete outfit with a color palette.

Return ONLY valid JSON in this exact structure (no markdown, no extra text):

{
  "outfitName": "Creative name for the look",
  "summary": "2-3 sentence styling rationale",
  "pieces": {
    "top": { "item": "description", "color": "color name", "hex": "#RRGGBB", "fabric": "fabric type" },
    "bottom": { "item": "description (for women/girls can be dress/skirt/lehenga/saree/trousers)", "color": "color name", "hex": "#RRGGBB", "fabric": "fabric type" },
    "footwear": { "item": "description", "color": "color name", "hex": "#RRGGBB" },
    "outerwear": { "item": "description (or Not needed)", "color": "color name", "hex": "#RRGGBB" },
    "accessories": [ { "item": "description", "color": "color name", "hex": "#RRGGBB" } ]
  },
  "colorPalette": [
    { "name": "Color Name", "hex": "#RRGGBB", "role": "primary/secondary/accent/neutral" }
  ],
  "colorHarmony": "complementary | analogous | monochromatic | triadic | neutral-based",
  "moodVibe": "1 line about how this outfit reflects the mood",
  "stylingTips": ["tip 1", "tip 2", "tip 3"]
}

Rules:
- Tailor the outfit strictly to the person's gender/age category (e.g. Girl/Woman = dresses, skirts, sarees, kurtis, heels; Boy/Man = shirts, trousers, blazers, sneakers; Old Woman/Old Man = modest, comfortable, elegant classics).
- colorPalette must have 4-5 colors with valid hex codes.
- All hex codes must be 6-digit #RRGGBB uppercase.
- Keep descriptions concise (max 10 words each).
- Be weather-appropriate.`;

app.post('/api/outfit', async (req, res) => {
  try {
    const { occasion, weather, mood, personType } = req.body;

    if (!occasion || !weather || !mood) {
      return res.status(400).json({ error: 'occasion, weather, and mood are required' });
    }

    if (!GROQ_API_KEY) {
      return res.status(500).json({ error: 'GROQ_API_KEY missing in .env' });
    }

    const profile = personType || 'Woman';
    const userPrompt = `Person Profile: ${profile}\nOccasion: ${occasion}\nWeather: ${weather}\nMood: ${mood}\n\nGenerate the outfit JSON tailored for this person.`;

    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + GROQ_API_KEY
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.8,
        max_tokens: 1500,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Groq API error:', response.status, errText);
      return res.status(502).json({ error: 'AI service error', details: errText });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return res.status(502).json({ error: 'Empty response from AI' });
    }

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch (e) {
      console.error('JSON parse failed:', content);
      return res.status(502).json({ error: 'AI returned invalid JSON' });
    }

    return res.json(parsed);
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { outfit, question } = req.body;

    if (!outfit || !question) {
      return res.status(400).json({ error: 'outfit and question are required' });
    }

    if (!GROQ_API_KEY) {
      return res.status(500).json({ error: 'GROQ_API_KEY missing in .env' });
    }

    const messages = [
      {
        role: 'system',
        content: 'You are StyleSense AI, a concise fashion stylist. Answer follow-up styling questions about the given outfit in 2-3 short sentences. Be practical and specific. Return plain text (not JSON).',
      },
      {
        role: 'user',
        content: `Current outfit JSON:\n${JSON.stringify(outfit)}\n\nQuestion: ${question}`,
      },
    ];

    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + GROQ_API_KEY
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.7,
        max_tokens: 300
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Groq chat error:', response.status, errText);
      return res.status(502).json({ error: 'AI chat service error' });
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(502).json({ error: 'Empty response from AI' });
    }

    return res.json({ answer });
  } catch (err) {
    console.error('Chat server error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'StyleSense AI' });
});

app.listen(PORT, () => {
  console.log('StyleSense AI server running on http://localhost:' + PORT);
});