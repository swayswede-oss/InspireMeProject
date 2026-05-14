package com.inspireme.auth.attendance;

import com.inspireme.auth.lesson.Lesson;
import com.inspireme.auth.lesson.LessonRepository;
import com.inspireme.auth.model.User;
import com.inspireme.auth.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {
    private final AttendanceRepository attendanceRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;

    public AttendanceService(AttendanceRepository attendanceRepository, LessonRepository lessonRepository, UserRepository userRepository) {
        this.attendanceRepository = attendanceRepository;
        this.lessonRepository = lessonRepository;
        this.userRepository = userRepository;
    }

    public Attendance recordAttendance(AttendanceRequest request) {
        Lesson lesson = lessonRepository.findById(request.getLessonId())
                .orElseThrow(() -> new IllegalArgumentException("Lesson not found"));
        User student = userRepository.findById(request.getStudentId())
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));

        Attendance attendance = new Attendance();
        attendance.setLesson(lesson);
        attendance.setStudent(student);
        attendance.setStatus(request.getStatus());
        attendance.setSubcategory(request.getSubcategory());
        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getByLesson(Long lessonId) { return attendanceRepository.findByLessonId(lessonId); }
    public List<Attendance> getByStudent(Long studentId) { return attendanceRepository.findByStudentId(studentId); }
}
