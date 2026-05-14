package com.inspireme.auth.memo;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum MemoRecipient {
    ALL,
    TEACHER,
    ADMIN,
    STUDENT;

    @JsonCreator
    public static MemoRecipient fromJson(String value) {
        if (value == null) {
            return null;
        }

        String normalized = value.trim()
                .replace("_", " ")
                .replace("-", " ")
                .toUpperCase();

        return switch (normalized) {
            case "ALL", "ALL RECIPIENTS", "EVERYONE" -> ALL;
            case "TEACHER", "TEACHERS" -> TEACHER;
            case "ADMIN", "ADMINS", "ADMINISTRATOR", "ADMINISTRATORS" -> ADMIN;
            case "STUDENT", "STUDENTS", "CLIENT", "CLIENTS" -> STUDENT;
            default -> throw new IllegalArgumentException("Unsupported memo recipient: " + value);
        };
    }

    @JsonValue
    public String toJson() {
        return name();
    }
}
