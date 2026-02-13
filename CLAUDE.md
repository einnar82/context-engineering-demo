# Context Engineering Demo App

A comprehensive interactive demo showing the power of context engineering in AI applications. Perfect for presentations and educational purposes.

## 🎯 What This Demo Shows

This app demonstrates **4 key aspects of context engineering** side-by-side:

1. **RAG (Retrieval Augmented Generation)** - How AI answers with vs without access to knowledge bases
2. **Memory & State Management** - How conversation history improves AI responses
3. **Prompt Engineering** - How well-crafted prompts produce better outputs
4. **Structured Outputs** - How to get consistent, parseable JSON responses

Each demo shows **WITHOUT Context** (left) vs **WITH Context Engineering** (right) so students can see the dramatic difference.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed ([download here](https://nodejs.org/))
- Claude API key from Anthropic ([get one here](https://console.anthropic.com/))

### Installation

1. **Extract the ZIP file** to a folder
2. **Open terminal/command prompt** in that folder
3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser** to: `http://localhost:5173`

That's it! The app should now be running.

---

## 🔑 API Key Configuration

The app needs a Claude API key to work. You have two options:

### Option 1: Environment Variable (Recommended)
Create a `.env` file in the project root:
```
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

### Option 2: Hardcode in App (For Demo Only)
Edit `src/App.jsx` and add your key at the top:
```javascript
const ANTHROPIC_API_KEY = 'your_api_key_here';
```

⚠️ **Never commit API keys to Git!**

---

## 🎬 How to Use During Your Presentation

### Setup Before Your Talk
1. Start the app: `npm run dev`
2. Test each demo tab to ensure API is working
3. Keep the browser tab open and ready

### Demo Flow (Recommended)

#### **Demo 1: RAG - Retrieval Augmented Generation**
**What to say:**
> "Let me show you what happens when AI has no access to documents versus when it can retrieve information first."

**Steps:**
1. Click the **RAG** tab
2. Use default question: "How many days of sick leave do employees get?"
3. Click **Run Demo**
4. Point out:
   - **Left (red)**: AI guesses or says "I don't know"
   - **Right (green)**: AI retrieves from knowledge base and gives exact answer (10 days)

**Key Takeaway:** *"RAG lets AI access external knowledge. Same model, different context, completely different result."*

---

#### **Demo 2: Memory & State Management**
**What to say:**
> "Watch what happens when AI forgets versus remembers our conversation."

**Steps:**
1. Click the **Memory** tab
2. First ask: "What's the maternity leave policy?"
3. Then ask: "What was my previous question?"
4. Point out:
   - **Left**: Can't answer, no memory
   - **Right**: Recalls the conversation

**Key Takeaway:** *"State management is critical for AI agents. This is how ChatGPT remembers your conversation."*

---

#### **Demo 3: Prompt Engineering**
**What to say:**
> "Same question, but watch how the quality changes with a better-engineered prompt."

**Steps:**
1. Click the **Prompt** tab
2. Use default: "Explain quantum computing"
3. Point out:
   - **Left**: Generic, technical explanation
   - **Right**: Student-friendly with analogies and practical examples

**Key Takeaway:** *"Prompt engineering isn't magic - it's giving AI the right role, context, and constraints."*

---

#### **Demo 4: Structured Outputs**
**What to say:**
> "For production systems, you need consistent, parseable outputs. This is how we do it."

**Steps:**
1. Click the **Structured** tab
2. Ask: "Give me the top 3 programming languages"
3. Point out:
   - **Left**: Plain text, hard to parse
   - **Right**: Perfect JSON, ready for your database

**Key Takeaway:** *"Structured outputs let AI integrate with real software systems - APIs, databases, UIs."*

---

## 💡 Interactive Tips

### Let Students Ask Questions
After showing the demos, let students type their own questions:
- "Try asking about remote work policy"
- "Ask about salary ranges"
- "See if it can remember your name across messages"

### Handle Common Issues
- **No API key error**: Make sure `.env` file is set up
- **Slow responses**: API calls take 3-5 seconds, this is normal
- **Different results**: AI responses vary slightly, that's OK

---

## 📋 Sample Knowledge Base

The RAG demo uses this company policy document:

```
COMPANY POLICY DOCUMENT - TechCorp Philippines

Leave Policy:
- Annual Leave: 15 days per year
- Sick Leave: 10 days per year (with medical certificate)
- Emergency Leave: 5 days per year
- Maternity Leave: 105 days (paid)
- Paternity Leave: 7 days (paid)

Work Hours:
- Standard: 9:00 AM - 6:00 PM
- Flexible hours available for senior engineers
- Remote work: 2 days per week allowed

Salary Schedule:
- Junior Developer: ₱35,000 - ₱50,000
- Mid-level Developer: ₱60,000 - ₱90,000
- Senior Developer: ₱100,000 - ₱150,000
- Lead Engineer: ₱160,000 - ₱220,000

Benefits:
- HMO coverage for employee + 2 dependents
- Rice subsidy: ₱2,000/month
- Transportation allowance: ₱3,000/month
- Internet allowance: ₱1,500/month (for remote workers)
```

You can modify this in `src/App.jsx` to use your own data!

---

## 🎨 Customization

### Change Colors
Edit `src/App.jsx` and modify the Tailwind classes:
- Primary color: `bg-cyan-500` → `bg-blue-500`, `bg-purple-500`, etc.
- Background: `bg-slate-900` → `bg-gray-900`, `bg-zinc-900`, etc.

### Add More Examples
In `src/App.jsx`, find the `demoConfigs` object and add new tabs:
```javascript
myNewDemo: {
  title: 'My Custom Demo',
  icon: <YourIcon className="w-5 h-5" />,
  color: 'bg-pink-500',
  question: 'Your default question',
  explainWithout: 'What happens without context',
  explainWith: 'What happens with context'
}
```

### Modify Knowledge Base
Search for `knowledgeBase` variable in `src/App.jsx` and replace with your own content.

---

## 🔧 Technical Details

### Tech Stack
- **React 18** - UI framework
- **Vite** - Build tool (super fast!)
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Anthropic API** - Claude Sonnet 4

### Project Structure
```
context-demo/
├── src/
│   ├── App.jsx          # Main demo component
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── CLAUDE.md           # This file!
```

### API Integration
The app uses Anthropic's Messages API:
```javascript
fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "x-api-key": ANTHROPIC_API_KEY,
    "anthropic-version": "2023-06-01",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1000,
    messages: [{ role: "user", content: prompt }],
  })
});
```

---

## 🐛 Troubleshooting

### "Failed to fetch" error
- Check your internet connection
- Verify API key is correct
- Make sure you have API credits

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Slow performance
- API calls take 3-5 seconds (normal)
- Run both demos in parallel for faster comparison
- Consider caching responses for repeated demos

### CORS errors
- This shouldn't happen with Anthropic API
- If it does, you may need a backend proxy

---

## 💰 API Costs

**Approximate costs per demo run:**
- Each comparison = 2 API calls (without + with context)
- ~500 tokens per call = 1000 tokens total
- Cost: ~$0.003 per demo (less than 1 cent!)
- 100 demos = ~$0.30

Very affordable for presentations!

---

## 📚 Learning Resources

Want to learn more about context engineering? Check these out:

- [Anthropic: Prompt Engineering](https://docs.anthropic.com/claude/docs/prompt-engineering)
- [Anthropic: Context Engineering for Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [OpenAI: Structured Outputs](https://openai.com/index/introducing-structured-outputs-in-the-api/)
- [Gartner: Context Engineering](https://www.gartner.com/en/articles/context-engineering)

---

## 🎓 For Students

After the demo, students should understand:

1. **RAG** - How to give AI access to external knowledge
2. **Memory** - Why state management matters for AI agents
3. **Prompts** - How to engineer better prompts for better results
4. **Structure** - How to get AI outputs that integrate with real systems

**Key Message:** Context engineering is the competitive edge. Same AI model, different context, dramatically different results.

---

## 📝 License

This demo is open source. Feel free to modify and use for educational purposes.

---

## 🙋 Questions?

If you run into issues during setup:
1. Check the Troubleshooting section above
2. Verify your API key is set correctly
3. Make sure Node.js 16+ is installed
4. Try the "clear cache and reinstall" steps

Good luck with your presentation! 🚀

---

**Built with ❤️ for Computer Engineering Students**
*Context is your competitive edge.*
