/**
 * Base URL for the Django API.
 * It defaults to http://localhost:8000 if the environment variable
 * NEXT_PUBLIC_API_BASE_URL is not set (e.g., during development).
 */
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  'http://localhost:8000'

/**
 * Fetch landing data from the Django API.
 * @returns The JSON response from the landing endpoint.
 */
export async function fetchLandingData(): Promise<unknown> {
  try {
    const response = await fetch(`${API_BASE}/api/landing/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(
        `Failed to fetch landing data (status ${response.status})`
      )
    }

    return await response.json()
  } catch (error) {
    // Re-throw the error so callers can handle it.
    throw error instanceof Error
      ? error
      : new Error('An unexpected error occurred while fetching landing data.')
  }
}
