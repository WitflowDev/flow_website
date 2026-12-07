/** Empty honeypot sent with public tool requests. A non-empty value is rejected by the API guard. */
export function publicToolJson(payload: object): string {
  return JSON.stringify({ ...payload, honeypot: '' });
}
