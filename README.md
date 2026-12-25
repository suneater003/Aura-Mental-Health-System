<h1 align="center">
<picture>
  <source media="(max-width: 640px)" srcset="docs/assets/hero-mobile.svg">
  <img src="docs/assets/hero.svg" width="100%" alt="Aura. Soft circles expand and contract like a slow breath, surrounded by check in, play, ground and talk.">
</picture>
</h1>

<p align="center"><b>Mood check-ins, calming activities and a supportive chat, built for students.</b></p>

<p align="center">
  <img src="docs/assets/badges/1-react.svg" height="26" alt="React: 19">
  <img src="docs/assets/badges/2-express.svg" height="26" alt="Express: MongoDB">
  <img src="docs/assets/badges/3-python.svg" height="26" alt="Python: FastAPI">
  <img src="docs/assets/badges/4-app.svg" height="26" alt="App: PWA">
  <img src="docs/assets/badges/5-use.svg" height="26" alt="Use: not clinical">
</p>

<p align="center">
  <a href="#a-look-inside"><img src="docs/assets/nav/demo.svg" height="42" alt="Demo"></a>
  <a href="#what-it-does"><img src="docs/assets/nav/features.svg" height="42" alt="Features"></a>
  <a href="#how-a-chat-message-is-handled"><img src="docs/assets/nav/architecture.svg" height="42" alt="Architecture"></a>
  <a href="#run-it-locally"><img src="docs/assets/nav/setup.svg" height="42" alt="Setup"></a>
  <a href="#roadmap"><img src="docs/assets/nav/roadmap.svg" height="42" alt="Roadmap"></a>
</p>

Some days are just heavy. Aura makes it easy to notice a mood, take a short break or write a worry down. I built it to learn how AI can be used in a sensitive setting without letting it make the most important decision.

> [!IMPORTANT]
> **Aura is not a medical device, a therapist or an emergency service.** It does not diagnose or treat anything, and its crisis check can miss messages. If you or someone near you may be in danger, contact local emergency services. In India you can call **Tele MANAS on 14416**, the government's free 24/7 mental-health helpline.

<p align="center"><a href="https://aura-mental-health-system.vercel.app">Live site</a> · <a href="docs/ARCHITECTURE.md">Architecture</a> · <a href="docs/API.md">API reference</a> · <a href="#known-limits">Known limits</a></p>

## A look inside

<table>
<tr>
<td width="50%" valign="top"><a href="docs/assets/screens/home.png"><img src="docs/assets/screens/home.png" width="100%" alt="Dashboard with streak, mindful minutes and mood choices"></a><br><sub>Dashboard</sub></td>
<td width="50%" valign="top"><a href="docs/assets/screens/checkin.png"><img src="docs/assets/screens/checkin.png" width="100%" alt="Check-in page with a daily tower and monthly calendar"></a><br><sub>Daily check-in</sub></td>
</tr>
</table>

<p align="center">
  <a href="docs/assets/screens/sanctuary.png"><img src="docs/assets/screens/sanctuary.png" width="92%" alt="Sanctuary page with colour therapy, emotion matching, meditation and balloon cards"></a><br>
  <sub>Sanctuary. All three are real screens opened without an account or server, so the numbers are empty.</sub>
</p>

**Try the interactive version:** follow a message through the safety check, or take four slow breaths. Clone or download the repository, then open [`showcase/index.html`](showcase/index.html) in a browser. GitHub shows that file as code and doesn’t run it.

## Why I built it

Many students don't look for help until things feel serious. Smaller habits, like noticing your mood, taking a breathing break or writing a worry down, are easier to start but also easy to drop.

Aura puts those habits in one place. The harder design question was the chatbot: what should happen when somebody says something serious? Aura's answer is that **a fixed rule check runs before any AI model sees the message**.

It is meant for students who want a light daily check-in, and for developers interested in how safety rules and language models can be combined.

## What it does

<table>
<tr>
<td width="50%" valign="top">

**Check-in**

Log a mood with a note, see recent history and a monthly calendar, and build a daily streak

</td>
<td width="50%" valign="top">

**Sanctuary**

Ten short activities, including breathing, 5-4-3-2-1 grounding, progressive muscle relaxation, balloon pop and zen tiles

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Aura AI**

Chat with a supportive assistant that remembers the current conversation

</td>
<td width="50%" valign="top">

**Daily summary**

When you open a chat that is more than 24 hours old, Aura summarises it and starts a fresh one

</td>
</tr>
<tr>
<td width="50%" valign="top">

**Crisis card**

Messages matching crisis phrases get helpline details instead of an AI reply

</td>
<td width="50%" valign="top">

**Installable app**

The frontend is a Progressive Web App

</td>
</tr>
</table>

## How a chat message is handled

<picture>
  <source media="(max-width: 640px)" srcset="docs/assets/flow-mobile.svg">
  <img src="docs/assets/flow.svg" width="100%" alt="Workflow. Message: A signed-in student writes to Aura. Safety rules: Crisis phrases are checked before any AI model. If it matches: Show the helpline card. No AI model is called. If it doesn’t: Ask Groq, then Gemini, then Hugging Face.">
</picture>

<details>
<summary><b>See every step and fallback</b></summary>

```mermaid
flowchart TD
    U[Student sends a message] --> N[Node.js API<br/>checks login, saves message]
    N --> H{Rule-based crisis check<br/>heuristics.py}
    H -- Match --> C[Return helpline card<br/>no AI model is called]
    H -- No match --> E[Optional emotion label<br/>DistilBERT, if it loaded]
    E --> G[Groq models]
    G -- all fail --> M1[Gemini, first key]
    M1 -- all fail --> M2[Gemini, second key]
    M2 -- all fail --> F[Hugging Face models]
    F -- all fail --> X[Fixed apology message]
    G & M1 & M2 & F --> R[Reply saved and shown]
```

</details>

**Why several providers?** Free AI services hit rate limits. If one model fails, Aura tries the next, and any provider without a key is skipped.

**Why rules for the crisis check?** The response is always the same and doesn't depend on a model's mood. The trade-off is that fixed phrases miss unusual wording, which is listed under [Known limits](#known-limits).

## Tech stack

| Part | Built with | Why |
|---|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Recharts, Framer Motion | Fast UI, charts and small animations |
| Main API | Node.js, Express 5, Mongoose, JWT, bcrypt | Accounts, moods, games and chat history |
| AI service | Python 3.11, FastAPI, Transformers | Keeps heavy AI libraries out of the main API |
| Database | MongoDB | Flexible documents for chats and mood logs |

## Run it locally

You need Node.js, Python 3.11 and a MongoDB database. Start the three parts in separate terminals.

<details>
<summary><b>1. Python AI service (port 8000)</b></summary>

```bash
cd backend-python
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS or Linux
pip install -r requirements.txt
cp .env.example .env           # then add at least one provider key
python -m uvicorn main:app --reload --port 8000
```

`torch` is a large download. If the emotion model can't load, the service still runs and uses keywords instead.
</details>

<details>
<summary><b>2. Node.js API (port 5000)</b></summary>

```bash
cd backend-node
npm install
cp .env.example .env           # then fill in MONGO_URI and JWT_SECRET
npm start
```

`JWT_SECRET` is **required**. There is no default on purpose, and the server stops with a clear message if it is missing. Generate one with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
</details>

<details>
<summary><b>3. Frontend (port 5173)</b></summary>

```bash
cd frontend
npm install
npm run dev
```
</details>

### Configuration

| Variable | Where | Required | Purpose |
|---|---|---|---|
| `MONGO_URI` | `backend-node/.env` | Yes | MongoDB connection string |
| `JWT_SECRET` | `backend-node/.env` | **Yes** | Signs login tokens. Use a long random value, different in every environment |
| `PORT` | `backend-node/.env` | No | Defaults to `5000` |
| `PYTHON_API_URL` | `backend-node/.env` | No | Defaults to `http://127.0.0.1:8000` |
| `GROQ_API_KEY`, `GEMINI_API_KEY_1`, `GEMINI_API_KEY_2`, `HF_TOKEN` | `backend-python/.env` | At least one | AI providers, tried in this order |
| `VITE_API_BASE_URL` | Frontend build | No | Defaults to `http://localhost:5000/api` |

## Privacy: where your data goes

- Accounts, mood logs and the current chat are stored in the app's MongoDB database.
- **Chat messages leave the app.** A normal message and the recent conversation are sent to whichever AI provider answers: Groq, Google or Hugging Face.
- Some text in the interface still says the AI runs locally. That is wrong, and fixing it is the first item on the roadmap.
- There is no button yet to delete your account or export your data.

Please don't enter details you wouldn't want a third-party service to receive.

## Testing

There is no automated test suite in the repository yet. On 25 December 2026 I checked the following in a separate copy of the code:

| Check | Result |
|---|---|
| Node API refuses to start when `JWT_SECRET` is missing or blank | Pass |
| One protected route in each of the five route groups rejects missing and wrongly signed tokens | Pass |
| Frontend production build | Pass |

These checks don't measure how well crisis detection or AI replies work, and Aura has not been clinically evaluated.

## Known limits

- **Crisis detection uses fixed phrases.** It can miss indirect, misspelled or non-English messages, and can misread messages about another person.
- **It depends on the AI service.** If the Python service is down, the user gets a generic message, not the crisis card.
- Mood labels come mostly from keywords, so they are rough hints.
- Helpline details are written into the code and need regular manual checking.

## Roadmap

- [x] Check-ins, ten activities, chat and an installable app
- [x] Rule-based crisis check before any AI model
- [ ] Correct the "runs locally" wording in the interface
- [ ] Run the crisis check in the Node API too, so it works when the AI service is down
- [ ] Always show helplines in the interface, not only after a match
- [ ] Add account deletion and data export
- [ ] Add automated tests for login, the crisis check and provider fallback
- [ ] Get the crisis wording and flow reviewed by a mental-health professional

## Repository structure

```
frontend/         React app: pages, activities, charts and PWA setup
backend-node/     Express API: routes, Mongoose models, JWT config
backend-python/   FastAPI service: crisis rules, mood analysis, AI providers
docs/             Architecture and API reference
```

More detail: [frontend guide](frontend/README.md) · [PWA setup](frontend/PWA_SETUP.md)
