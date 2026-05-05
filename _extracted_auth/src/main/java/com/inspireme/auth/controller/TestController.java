package com.inspireme.auth.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/secure")
    public Map<String, String> secure(Authentication authentication) {
        return Map.of(
                "message", "Authenticated request successful",
                "user", authentication.getName()
        );
    }

    @GetMapping("/teacher-only")
    public Map<String, String> teacherOnly(Authentication authentication) {
        return Map.of(
                "message", "Role-protected endpoint successful",
                "user", authentication.getName()
        );
    }
}
