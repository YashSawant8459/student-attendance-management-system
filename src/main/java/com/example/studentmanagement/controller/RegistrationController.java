package com.example.studentmanagement.controller;

import com.example.studentmanagement.dto.RegistrationRequestDto;
import com.example.studentmanagement.service.RegistrationService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "https://student-attendance-system-lake-three.vercel.app"
})
public class RegistrationController {

    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @RequestBody RegistrationRequestDto dto) {

        try {
            String message = registrationService.register(dto);
            return ResponseEntity.ok(java.util.Map.of("message", message));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(java.util.Map.of("message", e.getMessage()));
        }
    }
}