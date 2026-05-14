package com.inspireme.auth.attendance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByLessonId(Long lessonId);
    List<Attendance> findByStudentId(Long studentId);
    List<Attendance> findByLessonIdOrderByCreatedAtDesc(Long lessonId);
}
