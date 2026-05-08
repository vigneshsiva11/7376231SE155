# Campus Notification System Design

## Overview

This repository contains a React + Vite frontend assessment implementation for a campus notification platform. The app fetches real notification data from the Affordmed evaluation service, displays paginated and filtered notifications, ranks priority notifications, tracks viewed/unread state locally, and sends structured frontend logs through the required logging middleware endpoint.

## Frontend Architecture

The frontend lives in `notification_app_fe/` and uses JavaScript, React, Vite, Material UI, axios, and react-router-dom.

```text
notification_app_fe/
  src/
    components/
      ErrorState.jsx
      FilterBar.jsx
      Navbar.jsx
      NotificationCard.jsx
      PaginationControls.jsx
    pages/
      AllNotifications.jsx
      PriorityNotifications.jsx
    services/
      notificationService.js
    utils/
      logger.js
      priorityUtils.js
    App.jsx
    main.jsx
```

## Routing

- `/` renders the All Notifications page.
- `/priority` renders the Priority Notifications page.
- Unknown routes redirect to `/`.

## API Integration

Base URL:

```text
http://4.224.186.213/evaluation-service
```

Notifications endpoint:

```text
GET /notifications?limit={limit}&page={page}&notification_type={type}
```

In local development, the frontend calls `/evaluation-service` and Vite proxies that path to the remote evaluation service. This keeps browser traffic on `localhost:3000` and avoids cross-origin issues during assessment runs. The token is read from `VITE_EVALUATION_TOKEN` in `.env.local`. The repository includes `.env.example` and excludes real environment files from Git.

## Logging Middleware

Frontend logging is centralized in `src/utils/logger.js`. It exposes:

```js
Log(stack, level, pkg, message)
```

It posts to:

```text
POST /logs
```

Allowed values are validated before the network call:

- stack: `frontend`
- level: `debug`, `info`, `warn`, `error`, `fatal`
- package: `api`, `component`, `hook`, `page`, `state`

Logging failures are intentionally swallowed so observability issues do not break the user experience.

## State Management

The app uses local React state for page filters, loading status, error state, pagination, and top-N selection. Viewed notification IDs are stored in localStorage under:

```text
campus-notification-viewed-ids
```

Unread cards use a highlighted border/background. Viewed cards use a faded style.

## Priority Logic

Priority ranking is implemented in `src/utils/priorityUtils.js`.

Weights:

- Placement: 3
- Result: 2
- Event: 1

Sorting order:

1. Higher priority weight
2. Newer timestamp

The Priority page supports top 10, top 15, and top 20.

## Error Handling

The API service normalizes failed requests into structured errors. Unauthorized responses show a dedicated fallback UI explaining that the token may be expired or invalid. Network failures and other API errors show a retryable error state.

## Responsive Design

Material UI responsive props are used throughout:

- Grid cards are single-column on mobile, two-column on small screens, and three-column on desktop.
- Filters stack on mobile and align horizontally on wider screens.
- The app bar remains compact and sticky across viewport sizes.

## Submission Artifacts

The repository includes:

- Source code for the frontend app
- Standalone `logging-middleware/` implementation
- This system design document
- `screenshots/` folder for desktop/mobile proof
- `.env.example` for safe setup

Video recording is a submission artifact that should demonstrate navigation, filtering, pagination, priority selection, viewed/unread state, and the unauthorized fallback if the token is expired.
