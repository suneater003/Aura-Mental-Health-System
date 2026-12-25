# Aura frontend

The React 19 app for [Aura](../README.md), built with Vite and Tailwind CSS.

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run lint` | ESLint |
| `npm run preview` | Serve the production build |

Set `VITE_API_BASE_URL` to use an API other than `http://localhost:5000/api`. Include the `/api` part.

## Where things are

| Folder | Contents |
|---|---|
| `src/pages/` | Login, dashboard, home, activities (`sanchuary.jsx`), profile and crisis page |
| `src/components/` | Individual activities, charts and the crisis card |
| `src/hooks/useMindfulTracker.jsx` | Tracks time spent in activities |
| `src/utils/pwaRegister.js` | Registers the service worker |

PWA notes: [setup](PWA_SETUP.md) · [icons](ICON_GENERATION_GUIDE.md)
