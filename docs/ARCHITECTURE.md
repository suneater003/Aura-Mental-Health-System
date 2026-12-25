# Aura architecture

This page explains how the parts of Aura fit together and why. For endpoints, see [API.md](API.md).

## The three services

```mermaid
flowchart LR
    B[Browser<br/>React PWA] -->|JSON + bearer token| N[Node.js API<br/>Express, port 5000]
    N -->|Mongoose| D[(MongoDB)]
    N -->|JSON over HTTP| P[AI service<br/>FastAPI, port 8000]
    P -->|HTTPS| Q[Groq]
    P -->|HTTPS| G[Google Gemini]
    P -->|HTTPS| H[Hugging Face]
```

| Service | Responsible for | Main files |
|---|---|---|
| Frontend | Pages, activities, charts, storing the login token | `src/pages/`, `src/components/` |
| Node.js API | Accounts, permissions, saved data, calling the AI service | `backend-node/routes/`, `models/`, `config/jwt.js` |
| AI service | Crisis check, mood labels, AI replies and summaries | `backend-python/main.py`, `heuristics.py` |

The browser never calls the AI service directly. The Node API adds the saved conversation and passes the request on.

## Data model

| Collection | Contents | Rule |
|---|---|---|
| `User` | Profile, hashed password, streak and mindful minutes | Unique email and username |
| `MoodLog` | Score, emotions, notes, and a `positive`, `neutral` or `tough` label | Indexed by user and time |
| `Chat` | Current conversation, last summary, day counters | One document per user |
| `GameProgress` | Level, score and unlocked features | One per user and game |

## Login

1. Passwords are hashed with bcrypt.
2. A successful login returns a JWT that is valid for 30 days.
3. `config/jwt.js` is the only file that reads `JWT_SECRET`. The server exits at start-up if the value is missing or blank, so it can never fall back to a known secret.

Changing `JWT_SECRET` signs everyone out. That is expected.

## Crisis check

`HeuristicBrain.analyze()` runs first for every chat message:

1. Look for known phrases, then for combinations of an intent word and an ending.
2. If the message seems to be about someone else and has no first-person wording, treat it as grief instead of an emergency.
3. On a match, return the helpline card with `action: "trigger_warning"`. No AI provider is called.

This is a safety net with known gaps. It is not a clinical screening tool.

## Mood labels

`/api/analyze_mood` counts positive and negative keywords. If they are tied, it uses the DistilBERT classifier when available, or the user's own score.

## Provider fallback

| Order | Provider | Models tried |
|---|---|---|
| 1 | Groq | Llama 3.3 70B, Gemma 2 9B, Llama 3.1 8B, Mixtral 8x7B |
| 2 and 3 | Gemini, with two keys | 2.5 Pro, 2.5 Flash, 2.0 Flash, 2.0 Flash-Lite |
| 4 | Hugging Face | Llama 3 8B Instruct, TinyLlama 1.1B |

The list is `WATERFALL_CONFIG` in `main.py`. Providers retire models over time, so check it if every request fails. The Node API waits up to 30 seconds for an answer.

## Daily summary

There is no scheduled job. When a user opens a chat whose first message is over 24 hours old, the Node API asks for a summary, updates the day counters and clears the conversation.

## Deployment

The frontend is deployed on Vercel. The backend needs separate hosting for the Node API, the Python service and MongoDB. **Set a strong `JWT_SECRET` on the Node host before deploying**, or the server will not start.
