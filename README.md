# Max Verstappen Fan Website

Final project for the Advanced Web Programming course.

It's a website about Max Verstappen, the 4-time Formula 1 world champion.

- Frontend: Vue.js (components, Vue Router, a store for the shared data)
- Backend: Node.js + Express (API)
- Design: HTML and CSS

## Pages

- **Home**: presentation of Max and his main stats
- **Career**: all his seasons from 2015 to 2026 (click on a season to see the details)
- **Stats**: charts with his points and wins per season
- **Records**: some F1 records he holds
- **Quiz**: 6 questions about Max
- **Fans**: you can post a message (it is saved in the backend)

## API routes

| Method | Route | Description |
|---|---|---|
| GET | /api/driver | info about Max |
| GET | /api/seasons | all the seasons |
| GET | /api/seasons/:year | one season |
| GET | /api/records | the records |
| GET | /api/quiz | the quiz questions |
| GET | /api/messages | the fan messages |
| POST | /api/messages | add a fan message |

## Files

- `server.js`: the backend (Node.js + Express)
- `data.json`: the data about Max (seasons, records, quiz)
- `messages.json`: the fan messages
- `src/`: the frontend (Vue.js)
  - `views/`: one file per page
  - `components/`: StatCard, SeasonCard, BarChart
  - `router.js`: the pages and their URLs
  - `store.js`: the data shared between the pages
  - `style.css`: all the CSS
- `public/images/`: the images

## How to run the project

```
npm install
npm run dev
```

This starts the backend (port 3000) and the frontend (port 5173) at the same time.

Then open http://localhost:5173

## Team

- Oscar Dubreuil
- Gaspard Lieske
- Lucas Galleli

## Credits

Photos used for educational purposes only, all rights belong to their owners.
