package com.inspireme.backend.repositories;

import com.inspireme.backend.domain.entities.LessonNote;
import com.inspireme.backend.domain.entities.Memo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MemoRepository extends JpaRepository<Memo, UUID> {
    List<Memo> findByAuthorId(UUID authorId);
}
