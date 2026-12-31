
package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Subject;
import com.example.studentmanagement.service.SubjectService;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://student-attendance-sys-git-f2942c-student-attendance-management.vercel.app"
})
public class SubjectController {

    private final SubjectService subjectService;

    public SubjectController(SubjectService subjectService) {
        this.subjectService = subjectService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER', 'STUDENT')")
    public List<Subject> getAllSubjects() {
        return subjectService.getAllSubjects();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Subject addSubject(@RequestBody Subject subject) {
        return subjectService.addSubject(subject);
    }

    @DeleteMapping("/{id}")
@PreAuthorize("hasRole('ADMIN')")
public String deleteSubject(@PathVariable Integer id) {
    subjectService.deleteSubject(id);
    return "Subject deactivated successfully";
}
}
