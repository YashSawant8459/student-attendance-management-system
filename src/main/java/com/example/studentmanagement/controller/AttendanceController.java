
package com.example.studentmanagement.controller;

import com.example.studentmanagement.entity.Attendance;
import com.example.studentmanagement.service.AttendanceService;
import com.example.studentmanagement.dto.AttendanceRequest;
import com.example.studentmanagement.dto.LectureAttendanceResponse;
import com.example.studentmanagement.repository.AppUserRepository;
import com.example.studentmanagement.entity.AppUser;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = {
    "http://localhost:5173",
    "https://student-attendance-sys-git-f2942c-student-attendance-management.vercel.app"
})
public class AttendanceController {

    private final AttendanceService attendanceService;
    private final AppUserRepository appUserRepository;

    public AttendanceController(
            AttendanceService attendanceService,
            AppUserRepository appUserRepository) {
        this.attendanceService = attendanceService;
        this.appUserRepository = appUserRepository;
    }

    // Students can view only their own attendance
    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public List<Attendance> getMyAttendance(Authentication authentication) {

        AppUser user = appUserRepository
                .findByUsername(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));

                if (user.getStudent() == null) {
                    throw new ResponseStatusException(
                            HttpStatus.CONFLICT,
                            "Your account is not linked to a student record."
                    );
                }
                
                if (!user.getStudent().isActive()) {
                    throw new ResponseStatusException(
                            HttpStatus.FORBIDDEN,
                            "Your student account has been deactivated."
                    );
                }

        return attendanceService.getAttendanceByStudent(
                user.getStudent().getId()
        );
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public List<Attendance> getAllAttendance() {
        return attendanceService.getAllAttendance();
    }

    @GetMapping("/lecture/{lectureId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public List<Attendance> getAttendanceByLecture(
            @PathVariable Integer lectureId) {
        return attendanceService.getAttendanceByLecture(lectureId);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public Attendance markAttendance(@RequestBody Attendance attendance) {
        return attendanceService.markAttendance(attendance);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteAttendance(@PathVariable Integer id) {
        attendanceService.deleteAttendance(id);
    }

    @GetMapping("/percentage")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public double getAttendancePercentage(
            @RequestParam Integer studentId,
            @RequestParam Integer subjectId) {
        return attendanceService.getAttendancePercentage(studentId, subjectId);
    }

    @PostMapping("/bulk")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public List<Attendance> markBulkAttendance(
            @RequestBody AttendanceRequest request) {
        return attendanceService.markBulkAttendance(request);
    }

    @GetMapping("/lecture/{lectureId}/students")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public List<LectureAttendanceResponse> getLectureAttendance(
            @PathVariable Integer lectureId) {
        return attendanceService.getLectureAttendance(lectureId);
    }
}
