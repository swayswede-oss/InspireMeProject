package com.inspireme.backend.domain.entities;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "memos")
public class Memo {

    @Id
    @UuidGenerator
    private UUID id;

    private UUID authorId;

    //TODO: verify datatype
    private String audience;

    @Lob
    @Column(name = "memo_content", nullable = false)
    private String memoContent;

    //TODO: verify datatype
    @Column(name = "subcategory", nullable = true)
    private String subcategory;

    //Trying TIMESTAMP WITH TIME ZONE instead of TIMESTAMPTZ for H2 compatibility
    //for created_at and updated_at
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false, columnDefinition = "TIMESTAMP WITH TIME ZONE")
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", columnDefinition = "TIMESTAMP WITH TIME ZONE")
    private Instant updatedAt;

    protected Memo(){}

    public Memo(UUID id, UUID authorId, String audience, String memoContent, String subcategory) {
        this.id = id;
        this.authorId = authorId;
        this.audience = audience;
        this.memoContent = memoContent;
        this.subcategory = subcategory;
        this.createdAt = Instant.now();
    }

    public UUID getId() {
        return id;
    }

    /*
    public void setId(UUID id) {
        this.id = id;
    }*/

        public UUID getAuthorId() {
            return authorId;
        }

    /*
    Would authorship ever want to be re-assigned?
    public void setAuthorId(UUID authorId) {
        this.authorId = authorId;
    }*/

    public String getAudience() {
            return audience;
        }

    public void setAudience(String audience) {
        this.audience = audience;
    }

        public String getMemoContent() {
            return memoContent;
        }

        public void setMemoContent(String memoContent) {
            this.memoContent = memoContent;
        }

    public String getSubcategory() {
        return subcategory;
    }

    public void setSubcategory(String subcategory) {
        this.subcategory = subcategory;
    }

    public Instant getCreatedAt() {
            return createdAt;
        }

        public void setCreatedAt(Instant createdAt) {
            this.createdAt = createdAt;
        }

        public Instant getUpdatedAt() {
            return updatedAt;
        }

        public void setUpdatedAt(Instant updatedAt) {
            this.updatedAt = updatedAt;
        }


}

