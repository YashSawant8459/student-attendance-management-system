
package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Attendance;
import com.example.studentmanagement.entity.AttendanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Integer> {

    List<Attendance> findByLectureId(Integer lectureId);

    long countByStudentIdAndLectureSubjectIdAndStatus(
            Integer studentId,
            Integer subjectId,
            AttendanceStatus status
    );

    Optional<Attendance> findByStudentIdAndLectureId(
            Integer studentId,
            Integer lectureId
    );

    // Get attendance belonging to one student
    List<Attendance> findByStudent_Id(Integer studentId);
}
