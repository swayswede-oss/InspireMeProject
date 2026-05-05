package com.inspireme.auth.lesson;

import com.inspireme.auth.model.User;
import com.inspireme.auth.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LessonService {
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;

    public LessonService(LessonRepository lessonRepository, UserRepository userRepository) {
        this.lessonRepository = lessonRepository;
        this.userRepository = userRepository;
    }

    // Prototype decision: returning the Lesson entity is acceptable for now.
    public Lesson scheduleLesson(LessonRequest request) {
        User teacher = userRepository.findById(request.getTeacherId())
                .orElseThrow(() -> new IllegalArgumentException("Teacher not found"));
        User student = userRepository.findById(request.getStudentId())
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));

        Lesson lesson = new Lesson();
        lesson.setTeacher(teacher);
        lesson.setStudent(student);
        lesson.setScheduleAt(request.getScheduleAt());
        lesson.setDurationMinutes(request.getDurationMinutes() != null ? request.getDurationMinutes() : 60);
        lesson.setStatus(request.getStatus() != null ? request.getStatus() : LessonStatus.SCHEDULED);
        return lessonRepository.save(lesson);
    }

    public List<Lesson> getAllLessons() { return lessonRepository.findAll(); }
    public List<Lesson> getLessonsForTeacher(Long teacherId) { return lessonRepository.findByTeacherId(teacherId); }
    public List<Lesson> getLessonsForStudent(Long studentId) { return lessonRepository.findByStudentId(studentId); }
}
