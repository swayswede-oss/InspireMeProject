package com.inspireme.auth.repository;

import com.inspireme.auth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);

    default Optional<User> findByUsernameOrEmail(String login) {
        return findByUsername(login).or(() -> findByEmail(login));
    }
}
