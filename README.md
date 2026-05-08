# Affordmed Campus Notification Assessment

This repository contains the campus notification assessment project.

## Projects

- `notification_app_fe/`: React + Vite frontend using JavaScript, Material UI, axios, and react-router-dom.
- `logging-middleware/`: reusable logging middleware implementation for the required evaluation service log API.
- `screenshots/`: desktop and mobile screenshots for submission evidence.
- `notification_system_design.md`: architecture and implementation notes.

## Frontend Commands

```bash
cd notification_app_fe
npm install
npm run dev -- --port 3000
```

The app runs at:

```text
http://localhost:3000
```

## Environment

Create `notification_app_fe/.env.local` from `notification_app_fe/.env.example` and add a valid access token:

```text
VITE_API_BASE_URL=http://4.224.186.213/evaluation-service
VITE_EVALUATION_TOKEN=your_valid_token
```

Do not commit `.env.local`.
