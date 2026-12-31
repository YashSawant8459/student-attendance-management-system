
package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Lecture;
import com.example.studentmanagement.service.LectureService;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lectures")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://student-attendance-sys-git-f2942c-student-attendance-management.vercel.app"
})
public class LectureController {

    private final LectureService lectureService;

    public LectureController(LectureService lectureService) {
        this.lectureService = lectureService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public List<Lecture> getAllLectures() {
        return lectureService.getAllLectures();
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public Lecture addLecture(@RequestBody Lecture lecture) {
        return lectureService.addLecture(lecture);
    }

    @DeleteMapping("/{id}")
@PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
public String deleteLecture(@PathVariable Integer id) {
    lectureService.deleteLecture(id);
    return "Lecture deactivated successfully";
}
}
