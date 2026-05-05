package com.inspireme.auth.memo;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/memos")
public class MemoController {

    private final MemoService memoService;

    public MemoController(MemoService memoService) {
        this.memoService = memoService;
    }

    @GetMapping
    public ResponseEntity<List<MemoResponse>> getVisibleMemos(Authentication authentication) {
        return ResponseEntity.ok(memoService.getVisibleMemos(authentication.getName()));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'BOSS', 'TEACHER')")
    public ResponseEntity<MemoResponse> createMemo(@RequestBody MemoRequest request, Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(memoService.createMemo(authentication.getName(), request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'BOSS')")
    public ResponseEntity<Void> deleteMemo(@PathVariable Long id, Authentication authentication) {
        memoService.deleteMemo(authentication.getName(), id);
        return ResponseEntity.noContent().build();
    }
}
