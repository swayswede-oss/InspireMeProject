# Latest Team Alignment Notes

This package reflects the latest team direction for the InspireMe MVP prototype.

## What stayed intentionally simple
- Enum strategy was not refactored. The current enum/database setup is acceptable for the prototype.
- Lesson scheduling returns the `Lesson` entity for now.
- Error handling remains simple and consistent with the current prototype.
- DTO expansion is deferred unless the team revisits that area later.

## What was updated
- Auth now supports the team-facing route: `POST /api/auth/login`.
- Legacy `POST /auth/login` still works so older notes/tests do not break.
- Login accepts an `email` field, with `username` still accepted for backward compatibility.
- Demo passwords are aligned to the latest team update: `password`.
- Lesson and Attendance controllers/services were added for prototype integration.
- Lesson scheduling is restricted to Admin/Boss.
- Attendance recording is available to Teacher/Admin/Boss.
- Memo rules remain enforced:
  - Boss/Admin can send/delete memos.
  - Teacher can send only to Admin.
  - Student cannot send or delete memos.

## Seed users
- teacher1@inspireme.local / password -> TEACHER
- admin1@inspireme.local / password -> ADMIN
- boss1@inspireme.local / password -> BOSS
- student1@inspireme.local / password -> STUDENT
- client1@inspireme.local / password -> legacy STUDENT alias

## Prototype endpoints
- `POST /api/auth/login`
- `GET /api/memos`
- `POST /api/memos`
- `DELETE /api/memos/{id}`
- `GET /api/lessons`
- `POST /api/lessons`
- `GET /api/lessons/teacher/{teacherId}`
- `GET /api/lessons/student/{studentId}`
- `POST /api/attendance`
- `GET /api/attendance/lesson/{lessonId}`
- `GET /api/attendance/student/{studentId}`
