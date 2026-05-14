package com.inspireme.auth.memo;

import com.inspireme.auth.model.Role;
import com.inspireme.auth.model.User;
import com.inspireme.auth.repository.UserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MemoService {

    private final MemoRepository memoRepository;
    private final UserRepository userRepository;

    public MemoService(MemoRepository memoRepository, UserRepository userRepository) {
        this.memoRepository = memoRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public MemoResponse createMemo(String username, MemoRequest request) {
        User sender = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + username));

        validateMemoRequest(request);
        validateSendPermission(sender.getRole(), request.getRecipient());

        Memo memo = new Memo();
        memo.setTitle(normalizeTitle(request.getTitle()));
        memo.setContent(request.getContent().trim());
        memo.setRecipient(request.getRecipient());
        memo.setSender(sender);

        return toResponse(memoRepository.save(memo));
    }

    @Transactional(readOnly = true)
    public List<MemoResponse> getVisibleMemos(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + username));

        if (user.getRole() == Role.ADMIN || user.getRole() == Role.BOSS) {
            return memoRepository.findAllByOrderByCreatedAtDesc().stream()
                    .map(this::toResponse)
                    .toList();
        }

        List<MemoRecipient> visibleRecipients = visibleRecipientsFor(user.getRole());
        return memoRepository.findByRecipientInOrderByCreatedAtDesc(visibleRecipients).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public void deleteMemo(String username, Long id) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found: " + username));

        if (!(user.getRole() == Role.ADMIN || user.getRole() == Role.BOSS)) {
            throw new AccessDeniedException("Only Admin/Boss can delete memos");
        }

        if (!memoRepository.existsById(id)) {
            throw new IllegalArgumentException("Memo not found: " + id);
        }

        memoRepository.deleteById(id);
    }

    private void validateMemoRequest(MemoRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Memo request is required");
        }
        if (request.getContent() == null || request.getContent().isBlank()) {
            throw new IllegalArgumentException("Memo content is required");
        }
        if (request.getRecipient() == null) {
            throw new IllegalArgumentException("Memo recipient is required");
        }
    }

    private String normalizeTitle(String title) {
        if (title == null || title.isBlank()) {
            return "Studio Memo";
        }
        String trimmed = title.trim();
        return trimmed.length() > 120 ? trimmed.substring(0, 120) : trimmed;
    }

    private void validateSendPermission(Role senderRole, MemoRecipient recipient) {
        if (senderRole == Role.ADMIN || senderRole == Role.BOSS) {
            return;
        }
        if (senderRole == Role.TEACHER && recipient == MemoRecipient.ADMIN) {
            return;
        }
        throw new AccessDeniedException("This role cannot send a memo to " + recipient);
    }

    private List<MemoRecipient> visibleRecipientsFor(Role role) {
        if (role == Role.TEACHER) {
            return List.of(MemoRecipient.TEACHER, MemoRecipient.ALL);
        }
        if (role == Role.STUDENT) {
            return List.of(MemoRecipient.STUDENT, MemoRecipient.ALL);
        }
        return List.of(MemoRecipient.ALL);
    }

    private MemoResponse toResponse(Memo memo) {
        return new MemoResponse(
                memo.getId(),
                memo.getTitle(),
                memo.getContent(),
                memo.getRecipient(),
                memo.getSender().getId(),
                memo.getSender().getUsername(),
                memo.getSender().getRole().name(),
                memo.getCreatedAt()
        );
    }
}
