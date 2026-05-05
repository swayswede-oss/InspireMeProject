# InspireMe Auth Prototype — Code Review Notes

## What is working well

- The prototype has a clean Spring Boot structure for auth, config, controller, DTO, model, repository, security, and service layers.
- JWT login is already in place through `POST /auth/login`.
- Spring Security is configured for stateless authentication.
- Passwords are seeded with BCrypt rather than plain text.
- Roles are mapped into Spring Security authorities using the `ROLE_` prefix.
- The integration test verifies login and access to a protected endpoint.

## Recommended improvements before demo/integration

1. Replace test-only endpoints with real feature endpoints.
   - Keep `/api/test/*` for debugging if useful, but frontend should move toward `/api/users/me`, `/api/memos`, `/api/lessons`, `/api/attendance`, and `/api/notes`.

2. Enforce role behavior on the backend.
   - Do not rely only on frontend hiding buttons.
   - Admin/Boss should control scheduling and memo deletion.
   - Teacher should focus on notes, attendance, and limited memo publishing to Admin.
   - Student should remain read-only.

3. Add backend memo persistence.
   - The frontend memo feature currently works locally.
   - This extension adds a backend `Memo` entity, repository, service, and controller.

4. Add `/api/users/me`.
   - This helps frontend initialize role-based dashboards after login.

5. Keep student role naming consistent.
   - The checked package now uses `STUDENT` as the canonical role.
   - `client1` remains available only as a legacy demo login alias with the `STUDENT` role.

6. Move JWT secret out of committed properties for production.
   - Fine for prototype/demo.
   - For real deployment, use environment variables.

## Highest-value next steps for Adan

1. Memo backend persistence.
2. Role-based API enforcement.
3. `/api/users/me` endpoint.
4. Auth/JWT demo test cases.
5. API contract documentation for frontend.
