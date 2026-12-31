package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.RegistrationRequest;
import com.example.studentmanagement.service.RegistrationAdminService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/registrations")
@PreAuthorize("hasRole('ADMIN')")
public class RegistrationAdminController {

    private final RegistrationAdminService registrationAdminService;

    public RegistrationAdminController(
            RegistrationAdminService registrationAdminService) {
        this.registrationAdminService = registrationAdminService;
    }

    @GetMapping
    public List<RegistrationRequest> getPendingRequests() {
        return registrationAdminService.getPendingRequests();
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<?> approve(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(Map.of(
                    "message",
                    registrationAdminService.approveRequest(id)
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> reject(@PathVariable Integer id) {
        try {
            return ResponseEntity.ok(Map.of(
                    "message",
                    registrationAdminService.rejectRequest(id)
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", e.getMessage()));
        }
    }
}