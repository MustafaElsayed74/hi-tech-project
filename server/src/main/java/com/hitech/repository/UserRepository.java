package com.hitech.repository;

import com.hitech.model.User;
import com.hitech.model.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByMobile(String mobile);
    Optional<User> findByGoogleId(String googleId);
    List<User> findByRole(UserRole role);
    boolean existsByEmail(String email);
    boolean existsByMobile(String mobile);
}

