
package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.AppUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser, Integer> {

    Optional<AppUser> findByUsername(String username);

    boolean existsByUsername(String username);

    boolean existsByStudent_Id(Integer studentId);

    Optional<AppUser> findByStudent_Id(Integer studentId);
}
