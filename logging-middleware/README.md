# Logging Middleware

Reusable JavaScript logging middleware for the Affordmed evaluation service.

## API

```js
import { createLogger } from './logger.js'

const Log = createLogger({
  token: process.env.EVALUATION_ACCESS_TOKEN,
})

await Log('frontend', 'info', 'component', 'Homepage loaded')
```

## Endpoint

```text
POST http://4.224.186.213/evaluation-service/logs
```

## Payload

```json
{
  "stack": "frontend",
  "level": "info",
  "package": "component",
  "message": "Homepage loaded"
}
```

## Allowed Values

- stack: `frontend`
- level: `debug`, `info`, `warn`, `error`, `fatal`
- package: `api`, `component`, `hook`, `page`, `state`

Invalid values and missing tokens are ignored safely. Failed log requests are swallowed so logging never breaks the application.
