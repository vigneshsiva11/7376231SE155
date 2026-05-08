import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://4.224.186.213/evaluation-service'

const TOKEN = import.meta.env.VITE_EVALUATION_TOKEN

const allowedStacks = new Set(['frontend'])
const allowedLevels = new Set(['debug', 'info', 'warn', 'error', 'fatal'])
const allowedPackages = new Set(['api', 'component', 'hook', 'page', 'state'])

export async function Log(stack, level, pkg, message) {
  if (
    !TOKEN ||
    !allowedStacks.has(stack) ||
    !allowedLevels.has(level) ||
    !allowedPackages.has(pkg)
  ) {
    return
  }

  try {
    await axios.post(
      `${API_BASE_URL}/logs`,
      {
        stack,
        level,
        package: pkg,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      },
    )
  } catch {
    // Logging failures must not break the assessment app experience.
  }
}
