package com.inspireme.auth.dto;

import com.fasterxml.jackson.annotation.JsonAlias;

public class LoginRequest {
    // Current team direction is email-based login. Username remains accepted for older demos/tests.
    @JsonAlias({"username", "login"})
    private String email;
    private String password;

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    // Backward-compatible accessors used by existing AuthService/tests.
    public String getUsername() { return email; }
    public void setUsername(String username) { this.email = username; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
