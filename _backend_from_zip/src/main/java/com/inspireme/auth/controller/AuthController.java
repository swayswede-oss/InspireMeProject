package com.inspireme.auth.controller;

import com.inspireme.auth.dto.AuthResponse;
import com.inspireme.auth.dto.LoginRequest;
import com.inspireme.auth.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Supports both the legacy backend path and the frontend-aligned API path.
    @PostMapping({"/auth/login", "/api/auth/login"})
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
