package com.inspireme.auth.memo;

import com.fasterxml.jackson.annotation.JsonAlias;

/**
 * Request body for publishing a memo from the frontend.
 *
 * Frontend compatibility notes:
 * - Current UI may send either `recipient`, `recipientGroup`, `targetAudience`, or `to`.
 * - Current UI may send content only, so title is optional and defaults in the service.
 */
public class MemoRequest {
    private String title;
    private String content;

    @JsonAlias({"recipientGroup", "targetAudience", "to", "sendTo"})
    private MemoRecipient recipient;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public MemoRecipient getRecipient() { return recipient; }
    public void setRecipient(MemoRecipient recipient) { this.recipient = recipient; }
}
