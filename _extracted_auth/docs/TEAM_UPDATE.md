# Team Update - Backend Auth, Memo, Lesson, and Attendance Alignment

Hi team,

I updated the backend prototype to reflect the latest direction while keeping the implementation simple for the MVP.

## What was updated

- Auth now supports `POST /api/auth/login`.
- Existing `POST /auth/login` still works for backward compatibility.
- Login now accepts `email` as the preferred field, while `username` still works for older tests.
- Seed users now use the shared testing password: `password`.
- Memo persistence and role rules remain in place.
- LessonController and LessonService were added for basic lesson scheduling.
- AttendanceController and AttendanceService were added for basic attendance recording.
- Lesson scheduling is restricted to Admin/Boss.
- Attendance recording is available to Teacher/Admin/Boss.

## What was intentionally not refactored

- Enum handling was left as-is to avoid slowing down current progress.
- Lesson scheduling returns the Lesson entity for the prototype.
- Error handling remains simple for now.
- DTO expansion is deferred unless the team revisits that later.

## Seed users

All demo users use `password`.

- teacher1@inspireme.local -> TEACHER
- admin1@inspireme.local -> ADMIN
- boss1@inspireme.local -> BOSS
- student1@inspireme.local -> STUDENT
- client1@inspireme.local -> legacy STUDENT alias

## Main endpoints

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

## Next steps

- Frontend can integrate against `/api/auth/login` and the memo endpoints.
- Lesson and Attendance flows can now be tested and refined.
- Once the prototype is stable, we can revisit DTO cleanup, enum cleanup, and more consistent error handling.

Best,
Adan
