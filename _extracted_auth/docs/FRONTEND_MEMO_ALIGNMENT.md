# Frontend Memo Alignment Notes

This package was updated based on the latest Publish Memo screenshots and team update.

## Confirmed frontend behavior

- Boss/Admin dashboard has a Publish Memo panel.
- Boss/Admin can send memos to All Recipients, Teachers, Admin, or Students.
- Boss/Admin can delete published memos with a confirmation prompt.
- Teacher dashboard has limited memo publishing.
- Teachers can send memos only to Admin.
- Teachers cannot delete published memos.
- Teachers can view only memos sent to Teacher or All.
- Student dashboard is read-only.
- Students can view only memos sent to Student or All.
- Badge colors are frontend-only and do not need backend storage.

## Backend changes included

- Flexible memo request DTO for frontend compatibility.
- Optional memo title. If missing, title defaults to `Studio Memo`.
- Recipient aliases supported for dropdown labels, including `All Recipients`, `Teachers`, `Admins`, and `Students`.
- CORS enabled for common local frontend dev ports.
- JSON error responses added for API errors.

## Backend routes for frontend

- `GET /api/memos`
- `POST /api/memos`
- `DELETE /api/memos/{id}`

All routes require:

```http
Authorization: Bearer <token>
```

## Suggested axios payloads

Boss/Admin publish to all:
```json
{
  "content": "Ready to launch this project and get a singing note!",
  "recipientGroup": "All Recipients"
}
```

Teacher publish to Admin:
```json
{
  "content": "How is teaching at Inspire Me?",
  "recipientGroup": "Admin"
}
```
