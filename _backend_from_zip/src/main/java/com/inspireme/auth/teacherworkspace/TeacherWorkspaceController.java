package com.inspireme.auth.teacherworkspace;

import com.inspireme.auth.attendance.Attendance;
import com.inspireme.auth.attendance.AttendanceRepository;
import com.inspireme.auth.attendance.AttendanceStatus;
import com.inspireme.auth.lesson.Lesson;
import com.inspireme.auth.lesson.LessonRepository;
import com.inspireme.auth.lesson.LessonStatus;
import com.inspireme.auth.model.User;
import com.inspireme.auth.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.time.Instant;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/teacher-workspace")
@CrossOrigin(origins = "*")
public class TeacherWorkspaceController {

    private static final int NOTE_MAX_LENGTH = 120;

    private final LessonRepository lessonRepository;
    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;

    public TeacherWorkspaceController(
            LessonRepository lessonRepository,
            AttendanceRepository attendanceRepository,
            UserRepository userRepository
    ) {
        this.lessonRepository = lessonRepository;
        this.attendanceRepository = attendanceRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Object>> getStudentWorkspace(@PathVariable String studentId) {
        Optional<User> studentOpt = resolveUserIdentifier(studentId);
        if (studentOpt.isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        List<Lesson> lessons = lessonRepository.findByStudentId(studentOpt.get().getId());
        List<Object> history = new ArrayList<>();
        for (Lesson lesson : lessons) {
            Attendance attendance = findLatestAttendanceForLesson(lesson.getId());
            history.add(buildStudentHistoryItem(lesson, attendance));
        }
        return ResponseEntity.ok(history);
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Object>> getWorkspaceByTeacher(@PathVariable String teacherId) {
        Optional<User> teacherOpt = resolveUserIdentifier(teacherId);
        if (teacherOpt.isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        List<Lesson> teacherLessons = lessonRepository.findByTeacherIdOrderByScheduleAtDesc(teacherOpt.get().getId());
        Map<Long, List<Lesson>> lessonsByStudent = new LinkedHashMap<>();
        for (Lesson lesson : teacherLessons) {
            Long studentKey = lesson.getStudent().getId();
            lessonsByStudent.computeIfAbsent(studentKey, ignored -> new ArrayList<>()).add(lesson);
        }

        List<Object> workspace = new ArrayList<>();
        for (Map.Entry<Long, List<Lesson>> entry : lessonsByStudent.entrySet()) {
            List<Lesson> studentLessons = entry.getValue();
            Lesson latestLesson = studentLessons.get(0);
            Attendance latestAttendance = findLatestAttendanceForLesson(latestLesson.getId());
            workspace.add(buildTeacherWorkspaceItem(latestLesson, latestAttendance, studentLessons.size()));
        }

        return ResponseEntity.ok(workspace);
    }

    @PutMapping("/teacher/{teacherId}/students/{studentId}")
    public ResponseEntity<Map<String, Object>> saveStudentWorkspace(
            @PathVariable String teacherId,
            @PathVariable String studentId,
            @RequestBody(required = false) Map<String, Object> request
    ) {
        User teacher = requireUserIdentifier(teacherId, "Teacher");
        User student = requireUserIdentifier(studentId, "Student");

        String requestedLessonId = readString(request, "lessonId", "");
        String requestedStatus = readString(request, "attendanceStatus", "ATTENDED");
        String requestedNote = readString(request, "noteContent", "");

        Lesson targetLesson = resolveLessonForUpdate(teacher, student, requestedLessonId);

        Attendance attendance = findLatestAttendanceForLesson(targetLesson.getId());
        if (attendance == null) {
            attendance = new Attendance();
            attendance.setLesson(targetLesson);
            attendance.setStudent(student);
        }

        attendance.setStatus(toBackendStatus(requestedStatus));
        attendance.setSubcategory(trimToStorageLimit(requestedNote));
        Attendance savedAttendance = attendanceRepository.save(attendance);

        int lessonCount = lessonRepository
                .findByTeacherIdAndStudentIdOrderByScheduleAtDesc(teacher.getId(), student.getId())
                .size();

        return ResponseEntity.ok(buildTeacherWorkspaceItem(targetLesson, savedAttendance, lessonCount));
    }

    private Optional<User> resolveUserIdentifier(String rawIdentifier) {
        if (rawIdentifier == null || rawIdentifier.isBlank()) {
            return Optional.empty();
        }

        try {
            long numericId = Long.parseLong(rawIdentifier.trim());
            Optional<User> byId = userRepository.findById(numericId);
            if (byId.isPresent()) {
                return byId;
            }
        } catch (NumberFormatException ignored) {
            // Non-numeric user identifiers (username/email) are expected from the current frontend.
        }

        return userRepository.findByUsernameOrEmail(rawIdentifier.trim());
    }

    private User requireUserIdentifier(String rawIdentifier, String label) {
        return resolveUserIdentifier(rawIdentifier)
                .orElseThrow(() -> new IllegalArgumentException(label + " not found: " + rawIdentifier));
    }

    private Lesson resolveLessonForUpdate(User teacher, User student, String requestedLessonId) {
        if (requestedLessonId != null && !requestedLessonId.isBlank()) {
            try {
                long lessonId = Long.parseLong(requestedLessonId);
                Optional<Lesson> byId = lessonRepository.findById(lessonId);
                if (byId.isPresent()) {
                    Lesson lesson = byId.get();
                    boolean matchesTeacher = lesson.getTeacher().getId().equals(teacher.getId());
                    boolean matchesStudent = lesson.getStudent().getId().equals(student.getId());
                    if (matchesTeacher && matchesStudent) {
                        return lesson;
                    }
                }
            } catch (NumberFormatException ignored) {
                // Fall through to the latest lesson/new lesson fallback.
            }
        }

        List<Lesson> existingLessons = lessonRepository
                .findByTeacherIdAndStudentIdOrderByScheduleAtDesc(teacher.getId(), student.getId());
        if (!existingLessons.isEmpty()) {
            return existingLessons.get(0);
        }

        Lesson createdLesson = new Lesson();
        createdLesson.setTeacher(teacher);
        createdLesson.setStudent(student);
        createdLesson.setScheduleAt(LocalDateTime.now(ZoneOffset.UTC));
        createdLesson.setDurationMinutes(60);
        createdLesson.setStatus(LessonStatus.SCHEDULED);
        return lessonRepository.save(createdLesson);
    }

    private Attendance findLatestAttendanceForLesson(Long lessonId) {
        return attendanceRepository.findByLessonIdOrderByCreatedAtDesc(lessonId)
                .stream()
                .findFirst()
                .orElse(null);
    }

    private String readString(Map<String, Object> payload, String key, String fallback) {
        if (payload == null || !payload.containsKey(key) || payload.get(key) == null) {
            return fallback;
        }

        String value = String.valueOf(payload.get(key));
        return value.trim();
    }

    private AttendanceStatus toBackendStatus(String frontendStatus) {
        String normalized = frontendStatus == null ? "" : frontendStatus.trim().toUpperCase();
        return switch (normalized) {
            case "SAME_DAY_CANCELLATION", "NO_SHOW" -> AttendanceStatus.SDC;
            case "CANCELLED_ADVANCE" -> AttendanceStatus.PLANNED_CANCELLATION;
            case "SICK", "EMERGENCY" -> AttendanceStatus.SICK_OR_EMERGENCY;
            case "ATTENDED" -> AttendanceStatus.ATTENDED;
            default -> AttendanceStatus.ATTENDED;
        };
    }

    private String toFrontendStatus(AttendanceStatus backendStatus) {
        if (backendStatus == null) {
            return "ATTENDED";
        }

        return switch (backendStatus) {
            case ATTENDED -> "ATTENDED";
            case SDC -> "SAME_DAY_CANCELLATION";
            case PLANNED_CANCELLATION -> "CANCELLED_ADVANCE";
            case SICK_OR_EMERGENCY -> "SICK";
        };
    }

    private String trimToStorageLimit(String noteContent) {
        if (noteContent == null) {
            return "";
        }

        String normalized = noteContent.trim();
        if (normalized.length() <= NOTE_MAX_LENGTH) {
            return normalized;
        }

        return normalized.substring(0, NOTE_MAX_LENGTH);
    }

    private Map<String, Object> buildTeacherWorkspaceItem(Lesson lesson, Attendance attendance, int lessonCount) {
        Map<String, Object> item = new LinkedHashMap<>();
        item.put("studentId", String.valueOf(lesson.getStudent().getId()));
        item.put("lessonId", String.valueOf(lesson.getId()));
        item.put("scheduledAt", toIsoString(lesson.getScheduleAt()));
        item.put("lessonCount", lessonCount);
        item.put("attendanceStatus", toFrontendStatus(attendance != null ? attendance.getStatus() : null));
        item.put("noteContent", attendance != null && attendance.getSubcategory() != null ? attendance.getSubcategory() : "");
        item.put("markedAt", attendance != null ? toIsoString(attendance.getCreatedAt()) : null);
        item.put("noteUpdatedAt", attendance != null ? toIsoString(attendance.getCreatedAt()) : null);
        return item;
    }

    private Map<String, Object> buildStudentHistoryItem(Lesson lesson, Attendance attendance) {
        Map<String, Object> item = new LinkedHashMap<>();
        item.put("lessonId", String.valueOf(lesson.getId()));
        item.put("teacherId", String.valueOf(lesson.getTeacher().getId()));
        item.put("studentId", String.valueOf(lesson.getStudent().getId()));
        item.put("scheduledAt", toIsoString(lesson.getScheduleAt()));
        item.put("attendanceStatus", toFrontendStatus(attendance != null ? attendance.getStatus() : null));
        item.put("noteContent", attendance != null && attendance.getSubcategory() != null ? attendance.getSubcategory() : "");
        item.put("markedAt", attendance != null ? toIsoString(attendance.getCreatedAt()) : null);
        item.put("noteUpdatedAt", attendance != null ? toIsoString(attendance.getCreatedAt()) : null);
        return item;
    }

    private String toIsoString(LocalDateTime value) {
        if (value == null) {
            return Instant.now().toString();
        }

        return value.atOffset(ZoneOffset.UTC).format(DateTimeFormatter.ISO_OFFSET_DATE_TIME);
    }

    private String toIsoString(Instant value) {
        if (value == null) {
            return null;
        }

        return value.toString();
    }
}
