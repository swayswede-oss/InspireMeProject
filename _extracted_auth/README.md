# InspireMe Auth Prototype - Final Mapping Aligned

This prototype provides the InspireMe MVP backend foundation for authentication, JWT-secured endpoints, role-aware memo functionality, and starter Lesson/Attendance flows.

## Runtime

Default local/Hills setup uses H2 so PostgreSQL is not required.

```bash
mvn spring-boot:run
```

The API runs at:

```text
http://localhost:8080
```

## Demo users

Use the following demo accounts. Password is `password` for all accounts.

| Email | Username | Role |
|---|---|---|
| teacher1@inspireme.local | teacher1 | TEACHER |
| admin1@inspireme.local | admin1 | ADMIN |
| boss1@inspireme.local | boss1 | BOSS |
| student1@inspireme.local | student1 | STUDENT |
| client1@inspireme.local | client1 | STUDENT legacy alias |

## Auth

Preferred endpoint:

```http
POST /api/auth/login
```

Legacy endpoint still supported:

```http
POST /auth/login
```

Example:

```bash
curl -X POST http://localhost:8080/api/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"teacher1@inspireme.local","password":"password"}'
```

Response includes a JWT token:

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

Use the token on protected endpoints:

```bash
-H "Authorization: Bearer <JWT>"
```

## Memo endpoints

```http
GET /api/memos
POST /api/memos
DELETE /api/memos/{id}
```

Teacher sending memo to Admin:

```bash
curl -X POST http://localhost:8080/api/memos \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <JWT>" \
-d '{"content":"Teacher availability update","recipientGroup":"ADMIN"}'
```

Memo rules:

| Action | Boss/Admin | Teacher | Student |
|---|---|---|---|
| Send | All roles | Admin only | N/A |
| View | All | Teacher/All | Student/All |
| Delete | Yes | No | No |

## Lesson endpoints

Lesson scheduling is Admin/Boss controlled for the MVP.

```http
GET /api/lessons
POST /api/lessons
GET /api/lessons/teacher/{teacherId}
GET /api/lessons/student/{studentId}
```

Schedule lesson example:

```bash
curl -X POST http://localhost:8080/api/lessons \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <ADMIN_OR_BOSS_JWT>" \
-d '{"teacherId":1,"studentId":4,"scheduleAt":"2026-05-10T10:00:00","durationMinutes":60,"status":"SCHEDULED"}'
```

## Attendance endpoints

Attendance is Teacher/Admin/Boss controlled for the MVP.

```http
POST /api/attendance
GET /api/attendance/lesson/{lessonId}
GET /api/attendance/student/{studentId}
```

Record attendance example:

```bash
curl -X POST http://localhost:8080/api/attendance \
-H "Content-Type: application/json" \
-H "Authorization: Bearer <TEACHER_JWT>" \
-d '{"lessonId":1,"studentId":4,"status":"ATTENDED","subcategory":"Demo attendance record"}'
```

Supported attendance status values:

- ATTENDED
- SDC
- PLANNED_CANCELLATION
- SICK_OR_EMERGENCY

## Notes

- The prototype intentionally keeps Lesson return values simple by returning the Lesson entity.
- Enum/database cleanup is deferred until after the current prototype flow is stable.
- H2 is used for fast local testing; PostgreSQL profile is still available through `application-postgres.properties`.
