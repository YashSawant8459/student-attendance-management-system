
package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Attendance;
import com.example.studentmanagement.service.AttendanceService;
import com.example.studentmanagement.dto.AttendanceRequest;
import org.springframework.web.bind.annotation.*;
import com.example.studentmanagement.dto.LectureAttendanceResponse;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping
    public List<Attendance> getAllAttendance() {
        return attendanceService.getAllAttendance();
    }

    @GetMapping("/lecture/{lectureId}")
public List<Attendance> getAttendanceByLecture(
        @PathVariable Integer lectureId) {
    return attendanceService.getAttendanceByLecture(lectureId);
}

    @PostMapping
    public Attendance markAttendance(@RequestBody Attendance attendance) {
        return attendanceService.markAttendance(attendance);
    }

    @DeleteMapping("/{id}")
    public void deleteAttendance(@PathVariable Integer id) {
        attendanceService.deleteAttendance(id);
    }

    @GetMapping("/percentage")
public double getAttendancePercentage(
        @RequestParam Integer studentId,
        @RequestParam Integer subjectId) {

    return attendanceService.getAttendancePercentage(studentId, subjectId);
}

@PostMapping("/bulk")
public List<Attendance> markBulkAttendance(
        @RequestBody AttendanceRequest request) {

    return attendanceService.markBulkAttendance(request);
}

@GetMapping("/lecture/{lectureId}/students")
public List<LectureAttendanceResponse> getLectureAttendance(
        @PathVariable Integer lectureId) {

    return attendanceService.getLectureAttendance(lectureId);
}
}
