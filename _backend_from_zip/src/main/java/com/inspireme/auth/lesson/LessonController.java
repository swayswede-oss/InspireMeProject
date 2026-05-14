package com.inspireme.auth.lesson;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.stream.Collectors;
import com.inspireme.auth.model.User;

@RestController
@RequestMapping("/api/lessons")
@CrossOrigin(origins = "*")
public class LessonController {

    private static final Logger log = LoggerFactory.getLogger(LessonController.class);

    static class LessonDTO {
        public String id;
        public String teacherId;
        public String teacherName;
        public String studentId;
        public String studentName;
        public String scheduleAt;
        public String scheduledAt; // legacy alias for frontend compatibility
        public Integer durationMinutes;
        public String status;

        public LessonDTO(Lesson lesson) {
            this.id = lesson.getId() != null ? lesson.getId().toString() : null;
            User teacher = lesson.getTeacher();
            User student = lesson.getStudent();
            this.teacherId = teacher != null && teacher.getId() != null ? teacher.getId().toString() : null;
            this.teacherName = teacher != null ? teacher.getFirstName() + " " + teacher.getLastName() : null;
            this.studentId = student != null && student.getId() != null ? student.getId().toString() : null;
            this.studentName = student != null ? student.getFirstName() + " " + student.getLastName() : null;
            this.scheduleAt = lesson.getScheduleAt() != null ? lesson.getScheduleAt().toString() : null;
            this.scheduledAt = this.scheduleAt; // alias for frontend
            this.durationMinutes = lesson.getDurationMinutes();
            this.status = lesson.getStatus() != null ? lesson.getStatus().name() : null;
        }
    }

    @Autowired
    private LessonRepository lessonRepository;

    @GetMapping("")
    public ResponseEntity<List<LessonDTO>> getAllLessons() {
        try {
            log.info("getAllLessons called");
            List<LessonDTO> dtos = lessonRepository.findAll().stream().map(LessonDTO::new).collect(Collectors.toList());
            log.info("getAllLessons returning {} lessons", dtos.size());
            return ResponseEntity.ok(dtos);
        } catch (Exception e) {
            log.error("Error in getAllLessons: {}", e.getMessage(), e);
            throw e;
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<LessonDTO> getLessonById(@PathVariable Long id) {
        return lessonRepository.findById(id)
                .map(lesson -> ResponseEntity.ok(new LessonDTO(lesson)))
                .orElse(ResponseEntity.notFound().build());
    }
}
