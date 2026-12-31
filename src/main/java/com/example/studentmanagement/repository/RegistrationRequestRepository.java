package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.RegistrationRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RegistrationRequestRepository
        extends JpaRepository<RegistrationRequest, Integer> {

    List<RegistrationRequest> findByStatusOrderByCreatedAtDesc(
            String status
    );

    Optional<RegistrationRequest> findByUsername(String username);

    boolean existsByUsername(String username);
}