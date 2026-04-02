// ════════════════════════════════════════════════════
//  StockMind — Node.js Backend
//  A beginner-friendly Express server with OpenAI chat
// ════════════════════════════════════════════════════
//
//  STEP-BY-STEP SETUP:
//  1. Install Node.js from https://nodejs.org
//  2. Open terminal in this folder and run:
//       npm init -y
//       npm install express cors openai
//  3. Set your OpenAI API key (choose ONE method):
//       Option A — Set environment variable (recommended):
//         Mac/Linux:  export OPENAI_API_KEY="sk-..."
//         Windows:    set OPENAI_API_KEY=sk-...
//       Option B — Replace "YOUR_KEY_HERE" below (not recommended for production)
//  4. Start the server:
//       node server.js
//  5. Open index.html in your browser and chat!
// ════════════════════════════════════════════════════

const express = require('express');   // Web server framework
const cors    = require('cors');      // Allows browser to talk to this server
const OpenAI  = require('openai');    // OpenAI SDK

// ─── CONFIG ───────────────────────────────────────
const PORT = 3000;
const OPENAI_MODEL = 'gpt-3.5-turbo'; // or 'gpt-4o' if your key supports it

// Get your API key safely from environment variables
// Replace "YOUR_KEY_HERE" only if you can't set env variables
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'YOUR_KEY_HERE';

// ─── SETUP ────────────────────────────────────────
const app    = express();
const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

// Middleware — runs before every request
app.use(cors());                        // Allow cross-origin requests from browser
app.use(express.json());                // Parse JSON request bodies
app.use(express.static('.'));           // Serve static files (like index.html)

// ─── HEALTH CHECK ─────────────────────────────────
// Visit http://localhost:3000/health to confirm server is running
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'StockMind server is running!',
    time: new Date().toISOString()
  });
});

// ─── CHAT ENDPOINT ────────────────────────────────
// The frontend sends POST requests here with the user's message
app.post('/chat', async (req, res) => {
  // 1. Read the message and inventory from the request
  const { message, inventoryContext } = req.body;

  // 2. Validate — make sure we got a message
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Please provide a message.' });
  }

  // 3. Build the system prompt — this tells the AI its role
  const systemPrompt = `
You are StockMind, a helpful and concise AI assistant for a relational inventory control system.

Your job:
- Answer questions about the user's inventory clearly and helpfully
- Identify low-stock items, trends, and restock suggestions
- Help users understand their stock levels and inventory value
- Give actionable, specific advice based on actual inventory data

Rules:
- Always base your answers on the inventory data provided
- Be concise — 1-3 short paragraphs max
- Use bullet points when listing items
- If asked to restock an item, respond with JSON structured action (see below)
- Be friendly and professional

If the user asks to add/restock a specific SKU, include this at the end of your reply:
[ACTION:RESTOCK:SKU_CODE:QUANTITY]
Example: [ACTION:RESTOCK:ELC-001:50]

Current inventory data:
${inventoryContext}
`.trim();

  try {
    console.log(`📨 User: ${message}`);

    // 4. Call the OpenAI API
    const completion = await openai.chat.completions.create({
      model: OPENAI_MODEL,
      max_tokens: 500,
      temperature: 0.7,       // 0 = deterministic, 1 = creative
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: message }
      ]
    });

    // 5. Extract the AI's text reply
    let reply = completion.choices[0].message.content.trim();
    console.log(`🤖 AI: ${reply.slice(0, 80)}...`);

    // 6. Parse any structured action commands from the reply
    let action = null, sku = null, qty = null;
    const actionMatch = reply.match(/\[ACTION:RESTOCK:([A-Z0-9-]+):(\d+)\]/i);
    if (actionMatch) {
      action = 'restock';
      sku    = actionMatch[1];
      qty    = parseInt(actionMatch[2]);
      // Remove the action tag from the visible reply
      reply  = reply.replace(actionMatch[0], '').trim();
    }

    // 7. Send the response back to the frontend
    res.json({ reply, action, sku, qty });

  } catch (err) {
    // Handle different types of errors helpfully
    console.error('❌ OpenAI Error:', err.message);

    if (err.status === 401) {
      res.status(500).json({
        error: 'Invalid API key. Check your OPENAI_API_KEY environment variable.'
      });
    } else if (err.status === 429) {
      res.status(500).json({
        error: 'Rate limit reached. Wait a moment and try again.'
      });
    } else {
      res.status(500).json({
        error: `AI error: ${err.message}`
      });
    }
  }
});

// ─── START SERVER ─────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════╗');
  console.log('║   StockMind Server Running! ✅        ║');
  console.log(`║   http://localhost:${PORT}               ║`);
  console.log('║   Health: /health                    ║');
  console.log('╚══════════════════════════════════════╝');
  console.log('');

  if (OPENAI_API_KEY === 'YOUR_KEY_HERE') {
    console.log('⚠️  WARNING: No OpenAI API key found!');
    console.log('   Set it with: export OPENAI_API_KEY="sk-..."');
    console.log('');
  }

  console.log('Press Ctrl+C to stop the server.\n');
});