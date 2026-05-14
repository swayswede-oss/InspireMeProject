package com.inspireme.auth.user;

import com.inspireme.auth.model.Role;
import com.inspireme.auth.model.User;
import com.inspireme.auth.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> me(Authentication authentication) {
        var user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        return ResponseEntity.ok(toProfile(user));
    }

    @GetMapping("/teachers")
    public ResponseEntity<List<UserProfileResponse>> teachers() {
        var teachers = userRepository.findAll().stream()
                .filter(user -> user.getRole() == Role.TEACHER)
                .map(this::toProfile)
                .toList();

        return ResponseEntity.ok(teachers);
    }

    @GetMapping("/students")
    public ResponseEntity<List<UserProfileResponse>> students() {
        var students = userRepository.findAll().stream()
                .filter(user -> user.getRole() == Role.STUDENT)
                .map(this::toProfile)
                .toList();

        return ResponseEntity.ok(students);
    }

    private UserProfileResponse toProfile(User user) {
        return new UserProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRole().name()
        );
    }
}
