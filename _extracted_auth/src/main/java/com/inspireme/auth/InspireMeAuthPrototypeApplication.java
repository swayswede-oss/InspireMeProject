package com.inspireme.auth;

import com.inspireme.auth.attendance.Attendance;
import com.inspireme.auth.attendance.AttendanceRepository;
import com.inspireme.auth.attendance.AttendanceStatus;
import com.inspireme.auth.lesson.Lesson;
import com.inspireme.auth.lesson.LessonRepository;
import com.inspireme.auth.lesson.LessonStatus;
import com.inspireme.auth.model.Role;
import com.inspireme.auth.model.User;
import com.inspireme.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@SpringBootApplication
public class InspireMeAuthPrototypeApplication {

    public static void main(String[] args) {
        SpringApplication.run(InspireMeAuthPrototypeApplication.class, args);
    }

    @Bean
    CommandLineRunner seedData(UserRepository userRepository,
                               LessonRepository lessonRepository,
                               AttendanceRepository attendanceRepository,
                               PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.count() == 0) {
                User teacher = userRepository.save(new User(null, "teacher1", passwordEncoder.encode("password"), "Teacher", "One", "teacher1@inspireme.local", Role.TEACHER));
                User admin = userRepository.save(new User(null, "admin1", passwordEncoder.encode("password"), "Admin", "One", "admin1@inspireme.local", Role.ADMIN));
                User boss = userRepository.save(new User(null, "boss1", passwordEncoder.encode("password"), "Boss", "One", "boss1@inspireme.local", Role.BOSS));
                User student = userRepository.save(new User(null, "student1", passwordEncoder.encode("password"), "Student", "One", "student1@inspireme.local", Role.STUDENT));
                // Backward-compatible demo account in case older notes still use client language.
                User client = userRepository.save(new User(null, "client1", passwordEncoder.encode("password"), "Client", "Legacy", "client1@inspireme.local", Role.STUDENT));

                if (lessonRepository.count() == 0) {
                    Lesson lesson = new Lesson();
                    lesson.setTeacher(teacher);
                    lesson.setStudent(student);
                    lesson.setScheduleAt(LocalDateTime.now().plusDays(3).withSecond(0).withNano(0));
                    lesson.setDurationMinutes(60);
                    lesson.setStatus(LessonStatus.SCHEDULED);
                    Lesson savedLesson = lessonRepository.save(lesson);

                    Attendance attendance = new Attendance();
                    attendance.setLesson(savedLesson);
                    attendance.setStudent(student);
                    attendance.setStatus(AttendanceStatus.ATTENDED);
                    attendance.setSubcategory("Demo attendance record");
                    attendanceRepository.save(attendance);
                }
            }
        };
    }
}
