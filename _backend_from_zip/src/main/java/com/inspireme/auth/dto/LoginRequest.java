package com.inspireme.auth.dto;

import com.fasterxml.jackson.annotation.JsonAlias;

public class LoginRequest {

    // Accepts frontend email login and legacy username login payloads.
    @JsonAlias({"username", "email", "login"})
    private String username;

    private String password;

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
