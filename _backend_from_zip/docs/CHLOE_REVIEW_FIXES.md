# Chloe Review Fixes — Backend Stabilization Package

This package includes the backend fixes completed after frontend/backend integration testing.

## Fixed / Stabilized Endpoints

```http
POST /api/auth/login
POST /auth/login
GET /api/users/me
GET /api/users/teachers
GET /api/users/students
GET /api/memos
GET /api/lessons/student/{id}
GET /api/attendance/student/{id}
```

## Auth Fixes

- `/api/auth/login` now uses the same working login flow as legacy `/auth/login`.
- `LoginRequest` accepts both `email` and `username` using `@JsonAlias`.
- `SecurityConfig` permits `/api/auth/**`, `/auth/**`, and `/h2-console/**`.

## User Lookup Fixes

- Added `/api/users/teachers`.
- Added `/api/users/students`.
- `/api/users/me` returns a lightweight `UserProfileResponse`.
- Teacher/student lookup endpoints return frontend-safe profile DTOs instead of full entities.

## Lesson / Attendance Stabilization

- `/api/lessons/student/{id}` returns `200 []`.
- `/api/attendance/student/{id}` returns `200 []`.

These are MVP-safe placeholder responses to prevent frontend crashes before real lesson/attendance DB wiring is completed.

## Build Cleanup

- Removed duplicate H2 dependency warning from `pom.xml`.
- Added `spring.jpa.open-in-view=false` to reduce JPA warning noise.

## Validation Completed on Hills

Confirmed working via curl:

- Email login with `/api/auth/login`
- JWT-authenticated `/api/users/me`
- Teacher lookup
- Student lookup
- Memos endpoint
- Student lesson endpoint
- Student attendance endpoint

Confirmed build:

```bash
mvn clean test
```

Result:

- BUILD SUCCESS
- Tests run: 2
- Failures: 0
- Errors: 0
