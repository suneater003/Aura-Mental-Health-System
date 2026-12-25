# Aura API reference

Taken from the route files in `backend-node/routes/` and from `backend-python/main.py`.

## Node.js API

Base URL in development: `http://localhost:5000/api`

Except for sign-up and login, every route needs this header:

```
Authorization: Bearer <token>
```

A missing token returns `401`. An invalid or expired token returns `403`.

| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/signup` | Create an account |
| POST | `/auth/login` | Log in and receive a token |
| GET | `/auth/me` | Current user's profile |
| PUT | `/auth/profile` | Update the profile |
| GET | `/user/stats` | Streak and mindful minutes |
| POST | `/user/stats/update` | Update those values |
| POST | `/user/check-in` | Record today's check-in |
| GET | `/user/streak-status` | Daily streak details |
| POST | `/mood/log` | Save a mood |
| GET | `/mood/history` | Recent mood logs |
| GET | `/mood/analyze-chat-sentiment` | Sentiment from recent chat |
| GET | `/games/progress` | Saved activity progress |
| POST | `/games/progress/:gameId` | Save progress for one activity |
| GET | `/chat` | Current conversation; may trigger the daily summary |
| POST | `/chat` | Send a message |
| GET | `/chat/summary` | Last daily summary |
| GET | `/chat/analysis` | Count of positive and tough days |

`GET /health`, without the `/api` prefix, reports whether the server and MongoDB are connected.

### Example: send a message

```http
POST /api/chat
Content-Type: application/json
Authorization: Bearer <token>

{ "user_message": "I have three exams this week and I feel stuck." }
```

The response contains `response`, `action` and `history`.

| `action` | Meaning |
|---|---|
| `normal_chat` | Regular reply |
| `trigger_warning` | Crisis rule matched; the frontend shows support options |
| `server_offline` | The AI service could not be reached |

## Python AI service

Base URL in development: `http://127.0.0.1:8000`. It is meant to be called by the Node API, not by browsers, and has no login of its own, so keep it on a private network.

| Method | Path | Body |
|---|---|---|
| POST | `/api/chat` | `user_message`, `history` |
| POST | `/api/analyze_mood` | `text`, optional `mood_score` from 1 to 5 |
| POST | `/api/summarize_chat` | `history_text` |
| GET | `/health` | None |
