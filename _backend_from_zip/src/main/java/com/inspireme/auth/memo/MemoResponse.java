package com.inspireme.auth.memo;

import java.time.Instant;

public class MemoResponse {
    private Long id;
    private String title;
    private String content;
    private MemoRecipient recipient;
    private Long userId;
    private String senderUsername;
    private String senderRole;
    private Instant createdAt;

    public MemoResponse(Long id, String title, String content, MemoRecipient recipient,
                        Long userId, String senderUsername, String senderRole, Instant createdAt) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.recipient = recipient;
        this.userId = userId;
        this.senderUsername = senderUsername;
        this.senderRole = senderRole;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getContent() { return content; }
    public MemoRecipient getRecipient() { return recipient; }
    public Long getUserId() { return userId; }
    public String getSenderUsername() { return senderUsername; }
    public String getSenderRole() { return senderRole; }
    public Instant getCreatedAt() { return createdAt; }
}
