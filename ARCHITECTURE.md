
## Components

### 1. Frontend (public/)
- **index.html** - Main UI structure, match cards and layout
- **style.css** - Responsive styling, dark theme, mobile design
- **app.js** - Fetches data from API, renders live scores, auto-refresh logic

### 2. Backend (server.js)
- Express.js server running on Node.js
- Serves static files from `public/` folder
- Provides REST API endpoints for matches and points table
- Handles CORS and JSON responses

### 3. Database (db.json)
- Stores match data in JSON format
- Contains live, upcoming and completed matches
- Easy to replace with MongoDB / MySQL in future

### 4. Deployment
- **Platform:** Render (Free Web Service)
- **Build Command:** npm install
- **Start Command:** node server.js
- **Live URL:** https://krikbuzz-live-5guj.onrender.com

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | / | Serves homepage |
| GET | /api/matches | Get all matches |
| GET | /api/live | Get live matches |
| GET | /api/points-table | Get points table |

## Data Flow
1. User opens the live link
2. Browser loads index.html, style.css, app.js
3. app.js calls backend API using fetch()
4. server.js reads db.json and returns JSON
5. app.js renders scores on screen
6. Data auto-refreshes to show latest scores

## Security & Performance
- Static files cached by browser
- Lightweight JSON database for fast response
- No heavy framework, loads quickly on mobile

## Future Architecture
- Replace db.json with MongoDB Atlas
- Add WebSockets for true real-time ball-by-ball updates
- Add Redis caching for live scores
- Add authentication with JWT
