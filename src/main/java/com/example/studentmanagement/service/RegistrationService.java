package com.example.studentmanagement.service;

import com.example.studentmanagement.dto.RegistrationRequestDto;
import com.example.studentmanagement.entity.AppUser;
import com.example.studentmanagement.entity.RegistrationRequest;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.AppUserRepository;
import com.example.studentmanagement.repository.RegistrationRequestRepository;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.security.Role;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RegistrationService {

    private final AppUserRepository appUserRepository;
    private final RegistrationRequestRepository registrationRequestRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public RegistrationService(
            AppUserRepository appUserRepository,
            RegistrationRequestRepository registrationRequestRepository,
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {

        this.appUserRepository = appUserRepository;
        this.registrationRequestRepository = registrationRequestRepository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public String register(RegistrationRequestDto dto) {

        if (dto.getUsername() == null || dto.getUsername().isBlank()
                || dto.getPassword() == null || dto.getPassword().length() < 8) {
            throw new IllegalArgumentException(
                    "Username is required and password must have at least 8 characters.");
        }

        if (dto.getRole() == null ||
                (!dto.getRole().equalsIgnoreCase("STUDENT")
                && !dto.getRole().equalsIgnoreCase("TEACHER"))) {
            throw new IllegalArgumentException("Invalid registration role.");
        }

        String username = dto.getUsername().trim();

        if (appUserRepository.existsByUsername(username)
                || registrationRequestRepository.existsByUsername(username)) {
            throw new IllegalArgumentException("Username is already taken.");
        }

        if (dto.getName() == null || dto.getName().isBlank()
                || dto.getEmail() == null || dto.getEmail().isBlank()) {
            throw new IllegalArgumentException("Name and email are required.");
        }

        String role = dto.getRole().toUpperCase();

        // Existing students can create accounts immediately.
        if (role.equals("STUDENT")) {

            if (dto.getRollNumber() != null && !dto.getRollNumber().isBlank()) {

                Student student = studentRepository.findByRollNumberAndEmail(
                        dto.getRollNumber().trim(),
                        dto.getEmail().trim()
                );

                if (student != null) {

                    if (appUserRepository.existsByStudent_Id(student.getId())) {
                        throw new IllegalArgumentException(
                                "An account already exists for this student.");
                    }

                    AppUser user = new AppUser();
                    user.setUsername(username);
                    user.setPassword(passwordEncoder.encode(dto.getPassword()));
                    user.setRole(Role.STUDENT);
                    user.setStudent(student);

                    appUserRepository.save(user);

                    return "Registration successful. You can now log in.";
                }
            }
        }

        // New students and teachers must wait for admin approval.
        RegistrationRequest request = new RegistrationRequest();

        request.setUsername(username);
        request.setPasswordHash(passwordEncoder.encode(dto.getPassword()));
        request.setRole(role);
        request.setStatus("PENDING");
        request.setName(dto.getName().trim());
        request.setEmail(dto.getEmail().trim());
        request.setRollNumber(dto.getRollNumber());
        request.setDepartment(dto.getDepartment());
        request.setYear(dto.getYear());
        request.setSemester(dto.getSemester());

        registrationRequestRepository.save(request);

        return "Registration request submitted. Please wait for admin approval.";
    }
}