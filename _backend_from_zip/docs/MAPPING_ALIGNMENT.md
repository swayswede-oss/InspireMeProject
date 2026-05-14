# InspireMe Role, Memo, and Entity Mapping Alignment

This package has been aligned to the current `InspireMe — Role, Memo & System Mapping (Final MVP)` document.

## Role mapping
- `BOSS` / `ADMIN`: system control, lesson scheduling, memo management, all data access for MVP.
- `TEACHER`: lesson execution only, including attendance and lesson notes for assigned students.
- `STUDENT`: read-only view of personal progress, lesson history, notes, attendance, and targeted memos.

## Memo mapping
- Boss/Admin can send to `ALL`, `TEACHER`, `ADMIN`, or `STUDENT`.
- Teacher can send only to `ADMIN`.
- Student cannot send memos.
- Boss/Admin can delete memos.
- Teacher and Student cannot delete memos.
- Teacher views `TEACHER` and `ALL` memos.
- Student views `STUDENT` and `ALL` memos.

## Core entity mapping

### User
Mapping target: `firstName`, `lastName`, `email`, `role`.

Implemented:
- User entity now includes `firstName`, `lastName`, `email`, and `role`.
- Login supports email-based requests through the `email` alias while keeping username-based demo logins.
- `/api/users/me` returns profile fields needed for role-based UI.

### Lesson
Mapping target: `teacherId`, `studentId`, `scheduleAt`, `durationMinutes`, `status`.

Implemented as backend scaffold:
- `Lesson` entity
- `LessonStatus` enum
- `LessonRepository`

Note: Controller/service endpoints are intentionally left as next integration work so the team can align with the current frontend scheduling flow.

### Attendance
Mapping target: `lessonId`, `studentId`, `status`.

Implemented as backend scaffold:
- `Attendance` entity
- `AttendanceStatus` enum
- `AttendanceRepository`

Supported status values:
- `ATTENDED`
- `SDC`
- `PLANNED_CANCELLATION`
- `SICK_OR_EMERGENCY`

The enum also accepts frontend-friendly labels such as `Same Day Cancellation`, `Cancellation`, `Sick Day`, and `Emergency`.

### Memo/Post
Mapping target: `title`, `content`, `userId`, `createdAt`.

Implemented:
- `Memo` entity with title, content, sender/user, recipient, and createdAt.
- `MemoResponse` now includes `userId` in addition to sender username and role.

## Remaining next steps
- Build Admin/Boss lesson scheduling endpoints.
- Build Teacher attendance and lesson-note endpoints.
- Build Student read-only lesson history endpoints.
