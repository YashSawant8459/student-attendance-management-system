
package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Lecture;
import com.example.studentmanagement.service.LectureService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lectures")
@CrossOrigin(origins = "http://localhost:5173")
public class LectureController {

    private final LectureService lectureService;

    public LectureController(LectureService lectureService) {
        this.lectureService = lectureService;
    }

    @GetMapping
    public List<Lecture> getAllLectures() {
        return lectureService.getAllLectures();
    }

    @PostMapping
    public Lecture addLecture(@RequestBody Lecture lecture) {
        return lectureService.addLecture(lecture);
    }

    @DeleteMapping("/{id}")
    public void deleteLecture(@PathVariable Integer id) {
        lectureService.deleteLecture(id);
    }
}
