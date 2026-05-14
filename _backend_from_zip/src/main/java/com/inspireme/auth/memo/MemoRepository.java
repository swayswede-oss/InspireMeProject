package com.inspireme.auth.memo;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;

public interface MemoRepository extends JpaRepository<Memo, Long> {
    List<Memo> findByRecipientInOrderByCreatedAtDesc(Collection<MemoRecipient> recipients);
    List<Memo> findAllByOrderByCreatedAtDesc();
}
