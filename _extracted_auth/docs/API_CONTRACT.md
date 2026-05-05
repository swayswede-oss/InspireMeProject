# InspireMe MVP API Contract

## Authentication

### Login
`POST /api/auth/login`

Legacy alias: `POST /auth/login`

Request:
```json
{
  "email": "teacher1@inspireme.local",
  "password": "password"
}
```

Backward-compatible request:
```json
{
  "username": "teacher1",
  "password": "password"
}
```

Response:
```json
{
  "token": "<JWT>",
  "username": "teacher1",
  "email": "teacher1@inspireme.local",
  "firstName": "Teacher",
  "lastName": "One",
  "role": "TEACHER"
}
```

Use protected endpoints with:
```http
Authorization: Bearer <JWT>
```

## Memos

### Get visible memos
`GET /api/memos`

Visibility:
- Boss/Admin: all memos
- Teacher: memos targeted to TEACHER or ALL
- Student: memos targeted to STUDENT or ALL

### Create memo
`POST /api/memos`

Request:
```json
{
  "title": "Studio Memo",
  "content": "Teacher availability update",
  "recipientGroup": "ADMIN"
}
```

Rules:
- Boss/Admin can send to ALL, ADMIN, TEACHER, STUDENT
- Teacher can send only to ADMIN
- Student cannot send

### Delete memo
`DELETE /api/memos/{id}`

Rules:
- Boss/Admin only

## Lessons

### Get all lessons
`GET /api/lessons`

Rules:
- Admin/Boss only

### Schedule lesson
`POST /api/lessons`

Rules:
- Admin/Boss only

Request:
```json
{
  "teacherId": 1,
  "studentId": 4,
  "scheduleAt": "2026-05-10T10:00:00",
  "durationMinutes": 60,
  "status": "SCHEDULED"
}
```

Prototype return type:
- `Lesson` entity

### Get teacher lessons
`GET /api/lessons/teacher/{teacherId}`

Rules:
- Teacher/Admin/Boss

### Get student lessons
`GET /api/lessons/student/{studentId}`

Rules:
- Student/Admin/Boss

## Attendance

### Record attendance
`POST /api/attendance`

Rules:
- Teacher/Admin/Boss

Request:
```json
{
  "lessonId": 1,
  "studentId": 4,
  "status": "ATTENDED",
  "subcategory": "Demo attendance record"
}
```

Supported statuses:
- `ATTENDED`
- `SDC`
- `PLANNED_CANCELLATION`
- `SICK_OR_EMERGENCY`

### Get attendance by lesson
`GET /api/attendance/lesson/{lessonId}`

Rules:
- Teacher/Admin/Boss

### Get attendance by student
`GET /api/attendance/student/{studentId}`

Rules:
- Student/Teacher/Admin/Boss
