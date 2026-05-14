package com.inspireme.auth.attendance;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum AttendanceStatus {
    ATTENDED,
    SDC,
    PLANNED_CANCELLATION,
    SICK_OR_EMERGENCY;

    @JsonCreator
    public static AttendanceStatus fromJson(String value) {
        if (value == null) {
            return null;
        }
        String normalized = value.trim()
                .replace("-", " ")
                .replace("_", " ")
                .toUpperCase();

        return switch (normalized) {
            case "ATTENDED" -> ATTENDED;
            case "SDC", "SAME DAY CANCELLATION" -> SDC;
            case "PLANNED CANCELLATION", "CANCELLATION", "CANCELLED", "CANCELED" -> PLANNED_CANCELLATION;
            case "SICK", "SICK DAY", "EMERGENCY", "SICK EMERGENCY", "SICK OR EMERGENCY", "SICK/EMERGENCY" -> SICK_OR_EMERGENCY;
            default -> throw new IllegalArgumentException("Unsupported attendance status: " + value);
        };
    }

    @JsonValue
    public String toJson() {
        return name();
    }
}
