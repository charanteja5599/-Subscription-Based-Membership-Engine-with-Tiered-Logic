# StockMind — Relational Inventory Control System
### Beginner-Friendly AI-Powered App | Step-by-Step Guide

---

## What You Get
- **index.html** — Full frontend (inventory table, add/remove products, category filters)
- **server.js** — Node.js backend that connects to OpenAI
- **AI Chatbot** — Ask questions about your inventory in plain English

---

## Step-by-Step Setup

### Step 1 — Install Node.js
Download from: https://nodejs.org (choose the "LTS" version)

Verify it installed:
```bash
node --version   # Should show v18 or higher
npm --version    # Should show a version number
```

---

### Step 2 — Set Up the Project Folder
```bash
mkdir stockmind
cd stockmind
# Copy index.html and server.js into this folder
```

---

### Step 3 — Install Dependencies
```bash
npm init -y
npm install express cors openai
```

This installs 3 packages:
- **express** — creates your web server
- **cors** — lets the browser talk to the server
- **openai** — connects to ChatGPT

---

### Step 4 — Get Your OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key (starts with `sk-...`)

---

### Step 5 — Set Your API Key

**Mac/Linux:**
```bash
export OPENAI_API_KEY="sk-your-key-here"
```

**Windows (Command Prompt):**
```cmd
set OPENAI_API_KEY=sk-your-key-here
```

**Windows (PowerShell):**
```powershell
$env:OPENAI_API_KEY="sk-your-key-here"
```

---

### Step 6 — Start the Server
```bash
node server.js
```

You should see:
```
╔══════════════════════════════════════╗
║   StockMind Server Running! ✅        ║
║   http://localhost:3000               ║
╚══════════════════════════════════════╝
```

---

### Step 7 — Open the App
Open `index.html` in your web browser (double-click it or drag it to Chrome/Firefox).

You're done! 🎉

---

## How It Works (Explained Simply)

```
[You type in the browser]
        ↓
[index.html sends your message + inventory data to server.js]
        ↓
[server.js sends it to OpenAI's GPT API]
        ↓
[GPT reads your inventory and writes a smart reply]
        ↓
[server.js sends the reply back to your browser]
        ↓
[You see the AI's answer in the chat]
```

---

## Features

| Feature | Description |
|--------|-------------|
| Add Products | Name, SKU, qty, price, min level, category |
| Low Stock Alerts | Red badge when qty ≤ minimum level |
| Restock Modal | Click "+Stock" to add units |
| Category Filter | Click sidebar categories to filter |
| Search | Search by name, SKU, or category |
| AI Chat | Ask anything about your inventory |
| Persistent Storage | Data saved in browser localStorage |

---

## Example AI Questions to Try
- "Which products are running low?"
- "What is my total inventory value?"
- "Show me all Electronics products"
- "Add 50 units to SKU ELC-001"
- "What should I restock first?"
- "How many categories do I have?"

---

## File Structure
```
stockmind/
├── index.html    ← Frontend (open in browser)
├── server.js     ← Backend (run with Node.js)
├── package.json  ← Auto-created by npm init
└── node_modules/ ← Auto-created by npm install
```

---

## Troubleshooting

**"Cannot connect to server"**
→ Make sure `node server.js` is running in your terminal

**"Invalid API key"**
→ Double-check your OPENAI_API_KEY environment variable

**"Rate limit"**
→ Wait 30 seconds and try again (free tier has limits)

**Port already in use**
→ Change `const PORT = 3000` to `3001` in server.js

---

## Common Node.js Concepts (For Beginners)

| Term | Meaning |
|------|---------|
| `require()` | Import a package/library |
| `app.post()` | Handle incoming data from browser |
| `res.json()` | Send JSON data back to browser |
| `async/await` | Wait for slow things (like API calls) |
| `process.env` | Read environment variables safely |
| `console.log()` | Print to terminal for debugging |