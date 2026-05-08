# Campus Notification Frontend

React + Vite frontend for the campus notification assessment.

## Features

- All Notifications route at `/`
- Priority Notifications route at `/priority`
- Material UI components and responsive layout
- axios integration with the real evaluation service
- Pagination and notification type filters
- Top 10, top 15, and top 20 priority views
- Placement, Result, and Event priority ranking
- localStorage viewed/unread tracking
- Structured logging middleware calls across API, page, component, and state actions
- Graceful loading, empty, network error, and unauthorized token states

## Required Setup

```bash
npm install
```

Create `.env.local` from `.env.example`:

```text
VITE_API_BASE_URL=/evaluation-service
VITE_EVALUATION_TOKEN=replace_with_valid_access_token
```

## Run

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Verify

```bash
npm run lint
npm run build
```

## Notes

The Vite dev server proxies `/evaluation-service` to `http://4.224.186.213/evaluation-service` to keep browser requests on `localhost:3000`. The evaluation token is time-limited. If the API returns 401 or 403, add a fresh token to `.env.local` and restart the dev server.
