package com.inspireme.auth.lesson;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lessons")
@CrossOrigin(origins = "*")
public class LessonController {
    private final LessonService lessonService;

    public LessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','BOSS')")
    public ResponseEntity<List<Lesson>> getAllLessons() {
        return ResponseEntity.ok(lessonService.getAllLessons());
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','BOSS')")
    public ResponseEntity<Lesson> scheduleLesson(@RequestBody LessonRequest request) {
        return ResponseEntity.ok(lessonService.scheduleLesson(request));
    }

    @GetMapping("/teacher/{teacherId}")
    @PreAuthorize("hasAnyRole('TEACHER','ADMIN','BOSS')")
    public ResponseEntity<List<Lesson>> getTeacherLessons(@PathVariable Long teacherId) {
        return ResponseEntity.ok(lessonService.getLessonsForTeacher(teacherId));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('STUDENT','ADMIN','BOSS')")
    public ResponseEntity<List<Lesson>> getStudentLessons(@PathVariable Long studentId) {
        return ResponseEntity.ok(lessonService.getLessonsForStudent(studentId));
    }
}
