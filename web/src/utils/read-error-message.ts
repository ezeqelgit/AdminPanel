export function readErrorMessage(data: unknown, status: number) {
  if (data && typeof data === 'object' && 'message' in data) {
    const message = (data as { message: string | string[] }).message
    return Array.isArray(message) ? message.join(', ') : message
  }

  return `Request failed (${status})`
}
