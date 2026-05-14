package com.inspireme.auth.attendance;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    // MVP-safe placeholder endpoint for the Saturday push.
    // Returns 200 [] instead of 500 so the frontend student dashboard can render safely.
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<?>> getAttendanceForStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(List.of());
    }

    // MVP-safe placeholder endpoint for teacher dashboard flow.
    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<?>> getAttendanceForTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(List.of());
    }

    // MVP-safe placeholder endpoint for attendance recording flow.
    @PostMapping
    public ResponseEntity<String> recordAttendance(@RequestBody Object request) {
        return ResponseEntity.ok("Attendance endpoint is available.");
    }
}
