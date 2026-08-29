import { readErrorMessage } from '@/utils/read-error-message'

const BACKEND_DOWN =
  'Backend is not running. Start it with npm run start:dev in server.'

const credentials: RequestCredentials = 'include'

async function parseResponse<T>(response: Response) {
  const data: unknown = await response.json().catch(() => null)

  if (!response.ok) {
    return {
      ok: false as const,
      error: readErrorMessage(data, response.status),
    }
  }

  return { ok: true as const, data: data as T }
}

export async function postJson<T>(path: `/api/${string}`, body: unknown) {
  try {
    const response = await fetch(path, {
      method: 'POST',
      credentials,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    return parseResponse<T>(response)
  } catch {
    return { ok: false as const, error: BACKEND_DOWN }
  }
}

export async function postFormData<T>(path: `/api/${string}`, body: FormData) {
  try {
    const response = await fetch(path, {
      method: 'POST',
      credentials,
      body,
    })
    return parseResponse<T>(response)
  } catch {
    return { ok: false as const, error: BACKEND_DOWN }
  }
}

export async function patchFormData<T>(path: `/api/${string}`, body: FormData) {
  try {
    const response = await fetch(path, {
      method: 'PATCH',
      credentials,
      body,
    })
    return parseResponse<T>(response)
  } catch {
    return { ok: false as const, error: BACKEND_DOWN }
  }
}

export async function deleteJson<T>(path: `/api/${string}`, body?: unknown) {
  try {
    const response = await fetch(path, {
      method: 'DELETE',
      credentials,
      ...(body !== undefined
        ? {
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          }
        : {}),
    })
    return parseResponse<T>(response)
  } catch {
    return { ok: false as const, error: BACKEND_DOWN }
  }
}

export async function getJson<T>(path: `/api/${string}`) {
  try {
    const response = await fetch(path, { credentials })
    return parseResponse<T>(response)
  } catch {
    return { ok: false as const, error: BACKEND_DOWN }
  }
}
