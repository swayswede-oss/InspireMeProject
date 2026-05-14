# Bug Check and MVP Alignment Notes

## Checked Items
- JWT login flow and protected endpoint structure.
- Role model and role-based authorization setup.
- Memo persistence implementation and permissions.
- Alignment against current project decisions: Boss/Admin same for MVP, Admin-owned scheduling, teacher lesson focus, student read-only access.

## Fixes Applied
1. Role naming aligned to the current project language.
   - Changed canonical role from `CLIENT` to `STUDENT`.
   - Seeded `student1 / password123` as the preferred student login.
   - Kept `client1 / password123` as a legacy alias with the `STUDENT` role so older notes or frontend tests do not break immediately.

2. JWT filter hardened.
   - Invalid, malformed, or expired JWTs now return `401 Unauthorized` instead of potentially throwing an unhandled exception.

3. Memo permissions confirmed.
   - Boss/Admin can send to ALL, TEACHER, ADMIN, or STUDENT.
   - Teacher can send only to ADMIN.
   - Teacher can view TEACHER and ALL memos.
   - Student can view STUDENT and ALL memos.
   - Only Boss/Admin can delete memos.

## Remaining Integration Items
- Lesson scheduling endpoints still need to be owned by Admin/Boss only.
- Teacher endpoints should remain focused on attendance and lesson notes.
- Student endpoints should remain read-only.
- The frontend should switch to `STUDENT` as the canonical role label, even if `client1` remains available as a demo login alias.

## Local Verification Needed
Maven was not available in this environment, so run these locally after pulling in the changes:

```bash
mvn clean test
mvn spring-boot:run
```

Then test:
- `POST /auth/login` with `student1`, `teacher1`, `admin1`, and `boss1`.
- `GET /api/users/me` with each returned token.
- `POST /api/memos` as Teacher to ADMIN only.
- `POST /api/memos` as Student should fail.
- `DELETE /api/memos/{id}` as Teacher or Student should fail.


## Latest Frontend Memo Update Review
The newest screenshots and notes do require package updates. The frontend now has a real memo publishing UI and is attempting to use `axios.post`, so the backend needs to be tolerant of the frontend payload shape.

Updates made in this package:
- Memo request accepts `recipientGroup` as well as `recipient`.
- Memo request accepts dropdown-style labels such as `All Recipients`, `Teachers`, `Admin`, and `Students`.
- Memo title is optional because the UI appears content-first.
- CORS has been configured for local frontend development.
- JSON error responses were added to support frontend toast/error display.

Still not included:
- Full lesson scheduling implementation.
- Full attendance/lesson-note persistence implementation.
- Boss reporting dashboard backend.

These should stay as next-step workstreams because current milestone notes still identify attendance and lesson-note work as active/WIP areas.
