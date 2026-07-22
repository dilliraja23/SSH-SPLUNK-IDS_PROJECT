[OPEN] Auth Signin Signup Debug Session

- Session ID: `auth-signin-signup`
- Date: 2026-07-22
- Symptom: User cannot sign in or sign up from the frontend.
- Goal: Identify whether the failure is caused by frontend requests, backend startup/runtime errors, database initialization, or response handling.

## Hypotheses

1. Frontend auth requests do not match backend routes or payload/response shapes.
2. Backend auth dependencies are missing or import-time schema errors prevent auth endpoints from working.
3. User persistence is not initialized correctly, so registration fails before saving.
4. Frontend displays a generic error while backend returns a more specific validation/runtime error.
5. Frontend and backend are not both running on the expected local ports.

## Evidence Plan

1. Inspect current auth-related frontend and backend files.
2. Check static diagnostics for recently changed files.
3. Start backend and capture runtime errors.
4. Start frontend if needed and verify request flow.
5. Apply the smallest fix only after evidence confirms the root cause.
