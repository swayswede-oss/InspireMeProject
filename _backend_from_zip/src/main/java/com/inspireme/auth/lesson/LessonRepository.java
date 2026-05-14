package com.inspireme.auth.lesson;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
    List<Lesson> findByTeacherId(Long teacherId);
    List<Lesson> findByStudentId(Long studentId);
    List<Lesson> findByTeacherIdOrderByScheduleAtDesc(Long teacherId);
    List<Lesson> findByTeacherIdAndStudentIdOrderByScheduleAtDesc(Long teacherId, Long studentId);
}
