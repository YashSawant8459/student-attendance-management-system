package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.AppUser;
import com.example.studentmanagement.entity.RegistrationRequest;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.AppUserRepository;
import com.example.studentmanagement.repository.RegistrationRequestRepository;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.security.Role;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RegistrationAdminService {

    private final RegistrationRequestRepository requestRepository;
    private final AppUserRepository appUserRepository;
    private final StudentRepository studentRepository;

    public RegistrationAdminService(
            RegistrationRequestRepository requestRepository,
            AppUserRepository appUserRepository,
            StudentRepository studentRepository) {

        this.requestRepository = requestRepository;
        this.appUserRepository = appUserRepository;
        this.studentRepository = studentRepository;
    }

    public List<RegistrationRequest> getPendingRequests() {
        return requestRepository.findByStatusOrderByCreatedAtDesc("PENDING");
    }

    @Transactional
    public String approveRequest(Integer id) {

        RegistrationRequest request = requestRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Registration request not found."));

        if (!"PENDING".equals(request.getStatus())) {
            throw new IllegalArgumentException("This request has already been reviewed.");
        }

        if (appUserRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username already exists.");
        }

        AppUser user = new AppUser();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPasswordHash());

        if ("STUDENT".equals(request.getRole())) {

            if (request.getYear() == null) {
                throw new IllegalArgumentException("Student year is required.");
            }

            Student student = new Student();
            student.setName(request.getName());
            student.setEmail(request.getEmail());
            student.setRollNumber(request.getRollNumber());
            student.setDepartment(request.getDepartment());
            student.setYear(request.getYear());
            student.setSemester(request.getSemester());

            student = studentRepository.save(student);

            user.setRole(Role.STUDENT);
            user.setStudent(student);

        } else if ("TEACHER".equals(request.getRole())) {

            user.setRole(Role.TEACHER);

        } else {
            throw new IllegalArgumentException("Invalid registration role.");
        }

        appUserRepository.save(user);

        request.setStatus("APPROVED");
        requestRepository.save(request);

        return "Registration approved successfully.";
    }

    @Transactional
    public String rejectRequest(Integer id) {

        RegistrationRequest request = requestRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Registration request not found."));

        if (!"PENDING".equals(request.getStatus())) {
            throw new IllegalArgumentException("This request has already been reviewed.");
        }

        request.setStatus("REJECTED");
        requestRepository.save(request);

        return "Registration request rejected.";
    }
}