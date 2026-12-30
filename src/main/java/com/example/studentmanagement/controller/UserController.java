
package com.example.studentmanagement.controller;

import com.example.studentmanagement.dto.CreateUserRequest;
import com.example.studentmanagement.entity.AppUser;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.AppUserRepository;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.security.Role;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@PreAuthorize("hasRole('ADMIN')")
public class UserController {

    private final AppUserRepository repository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public UserController(
            AppUserRepository repository,
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping
    public Map<String, String> createUser(
            @RequestBody CreateUserRequest request) {

        if (request.getUsername() == null ||
                request.getUsername().isBlank() ||
                request.getPassword() == null ||
                request.getPassword().length() < 8 ||
                request.getRole() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Provide a username, a password of at least 8 characters, and a role."
            );
        }

        if (request.getRole() == Role.ADMIN) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Additional admin accounts cannot be created through this endpoint."
            );
        }

        if (repository.existsByUsername(request.getUsername().trim())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Username already exists."
            );
        }

        AppUser user = new AppUser();
        user.setUsername(request.getUsername().trim());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        if (request.getRole() == Role.STUDENT) {
            linkStudent(user, request.getStudentId());
        } else if (request.getStudentId() != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only STUDENT accounts can be linked to student records."
            );
        }

        repository.save(user);

        return Map.of(
                "message", "User created successfully",
                "username", user.getUsername(),
                "role", user.getRole().name()
        );
    }

    @PutMapping("/{username}/student/{studentId}")
    public Map<String, String> linkExistingStudent(
            @PathVariable String username,
            @PathVariable Integer studentId) {

        AppUser user = repository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found."
                ));

        if (user.getRole() != Role.STUDENT) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only STUDENT accounts can be linked."
            );
        }

        linkStudent(user, studentId);
        repository.save(user);

        return Map.of(
                "message", "Student account linked successfully",
                "username", user.getUsername(),
                "studentId", studentId.toString()
        );
    }

    private void linkStudent(AppUser user, Integer studentId) {

        if (studentId == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A student ID is required for STUDENT accounts."
            );
        }

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Student record not found."
                ));

        boolean alreadyLinked = repository.existsByStudent_Id(studentId);

        if (alreadyLinked) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This student record is already linked to an account."
            );
        }

        user.setStudent(student);
    }
}
