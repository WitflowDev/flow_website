type SupabaseQueryError = {
  code?: string;
  message: string;
  details?: string | null;
  hint?: string | null;
};

/** Log a real PostgREST/network failure and throw so the route error boundary renders. */
export function throwSupabaseError(scope: string, error: SupabaseQueryError): never {
  console.error(scope, {
    code: error.code ?? null,
    message: error.message,
    details: error.details ?? null,
    hint: error.hint ?? null,
  });
  throw new Error(scope);
}
