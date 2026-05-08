import axios from 'axios'

const DEFAULT_BASE_URL = 'http://4.224.186.213/evaluation-service'

const allowedStacks = new Set(['frontend'])
const allowedLevels = new Set(['debug', 'info', 'warn', 'error', 'fatal'])
const allowedPackages = new Set(['api', 'component', 'hook', 'page', 'state'])

function isValidLog(stack, level, pkg) {
  return (
    allowedStacks.has(stack) &&
    allowedLevels.has(level) &&
    allowedPackages.has(pkg)
  )
}

export function createLogger({
  baseUrl = DEFAULT_BASE_URL,
  token = process.env.EVALUATION_ACCESS_TOKEN,
} = {}) {
  return async function Log(stack, level, pkg, message) {
    if (!token || !isValidLog(stack, level, pkg)) {
      return
    }

    try {
      await axios.post(
        `${baseUrl}/logs`,
        {
          stack,
          level,
          package: pkg,
          message,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
    } catch {
      // Logging must never fail the caller.
    }
  }
}

export const Log = createLogger()
