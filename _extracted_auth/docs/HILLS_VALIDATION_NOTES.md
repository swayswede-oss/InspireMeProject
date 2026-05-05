# Hills Validation Notes

These updates reflect the setup that was successfully validated on the CCSF Hills server.

## Environment fixes applied

- Java target changed from 21 to 17 because Hills provides Java 17.
- H2 dependency changed to runtime scope so the app can run without PostgreSQL.
- Default `application.properties` now uses H2 in-memory database for local/Hills testing.
- Optional PostgreSQL settings moved into `application-postgres.properties`.
- JWT config now includes:
  - `app.jwt.secret` as a Base64-encoded value
  - `app.jwt.expiration-ms=86400000`

## Validated commands

```bash
mvn clean test
mvn spring-boot:run
```

## Validated login

```bash
curl -X POST http://localhost:8080/auth/login \
-H "Content-Type: application/json" \
-d '{"username":"teacher1","password":"password123"}'
```

Expected result: returns a JWT token and user profile with role `TEACHER`.

## Validated memo behavior

Teacher can publish to Admin:

```bash
curl -X POST http://localhost:8080/api/memos \
-H "Content-Type: application/json" \
-H "Authorization: Bearer $TOKEN" \
-d '{"content":"Teacher availability update for next week","recipientGroup":"ADMIN"}'
```

Teacher is blocked from publishing to Student:

```bash
curl -X POST http://localhost:8080/api/memos \
-H "Content-Type: application/json" \
-H "Authorization: Bearer $TOKEN" \
-d '{"content":"Should fail","recipientGroup":"STUDENT"}'
```

Expected result: `Forbidden` response.

## Current alignment

This backend aligns with the MVP mapping:

- Boss/Admin: system control, scheduling, memo management.
- Teacher: lesson execution, attendance, lesson notes, and limited memo publishing to Admin.
- Student: read-only access.
- Memo recipients: `ALL`, `ADMIN`, `TEACHER`, `STUDENT`.
