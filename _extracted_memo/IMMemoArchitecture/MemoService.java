package com.inspireme.backend.services;

import com.inspireme.backend.domain.entities.LessonNote;
import com.inspireme.backend.domain.entities.Memo;
import com.inspireme.backend.repositories.LessonNoteRepository;
import com.inspireme.backend.repositories.MemoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class MemoService {

    private final MemoRepository memoRepository;

    @Autowired
    public MemoService(MemoRepository memoRepository) {
        this.memoRepository = memoRepository;
    }

    public Memo saveMemo(Memo memo) {
        return memoRepository.save(memo);
    }

    public List<Memo> findAllMemos() {
        return memoRepository.findAll();
    }

    public List<Memo> findMemoByAuthorId(UUID authorId) {
        return memoRepository.findByAuthorId(authorId);
    }
}
