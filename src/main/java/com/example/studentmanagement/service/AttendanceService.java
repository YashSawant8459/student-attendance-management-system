
package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Attendance;
import com.example.studentmanagement.entity.AttendanceStatus;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.entity.Subject;
import com.example.studentmanagement.entity.Lecture;

import com.example.studentmanagement.repository.AttendanceRepository;
import com.example.studentmanagement.repository.LectureRepository;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.transaction.annotation.Transactional;
import com.example.studentmanagement.dto.AttendanceRequest;
import com.example.studentmanagement.dto.LectureAttendanceResponse;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.HashSet;
import java.util.Set;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final LectureRepository lectureRepository;
    private final StudentRepository studentRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            LectureRepository lectureRepository,
            StudentRepository studentRepository) {

        this.attendanceRepository = attendanceRepository;
        this.lectureRepository = lectureRepository;
        this.studentRepository = studentRepository;
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    public List<Attendance> getAttendanceByStudent(Integer studentId) {
        return attendanceRepository.findByStudent_Id(studentId);
    }
    
    public Attendance markAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    public void deleteAttendance(Integer id) {
        attendanceRepository.deleteById(id);
    }

    public List<Attendance> getAttendanceByLecture(Integer lectureId) {
        return attendanceRepository.findByLectureId(lectureId);
    }

    public double getAttendancePercentage(Integer studentId, Integer subjectId) {

        long totalLectures = lectureRepository.countBySubjectIdAndActiveTrue(subjectId);

        if (totalLectures == 0) {
            return 0.0;
        }

        long presentLectures =
                attendanceRepository.countByStudentIdAndLectureSubjectIdAndStatus(
                        studentId,
                        subjectId,
                        AttendanceStatus.PRESENT
                );

        return (presentLectures * 100.0) / totalLectures;
    }

    @Transactional
    public List<Attendance> markBulkAttendance(AttendanceRequest request) {

        var lecture = lectureRepository.findById(request.getLectureId())
                .orElseThrow(() -> new RuntimeException("Lecture not found"));
                if (!lecture.isActive()) {
                    throw new RuntimeException("Cannot mark attendance for a deactivated lecture");
                }
        List<Attendance> records = new ArrayList<>();
        Set<Integer> processedStudentIds = new HashSet<>();

        for (AttendanceRequest.StudentAttendance item :
                request.getAttendanceList()) {
            
                    if (!processedStudentIds.add(item.getStudentId())) {
                        throw new RuntimeException("Duplicate student in attendance request");
                    }

            Student student = studentRepository.findById(item.getStudentId())
                    .orElseThrow(() -> new RuntimeException("Student not found"));

                    if (!student.isActive()) {
                        throw new RuntimeException("Cannot mark attendance for a deactivated student");
                    }
            if (!java.util.Objects.equals(
                    student.getDepartment(),
                    lecture.getSubject().getDepartment())
                    || !java.util.Objects.equals(
                    student.getYear(),
                    lecture.getSubject().getYear())
                    || !java.util.Objects.equals(
                    student.getSemester(),
                    lecture.getSubject().getSemester())) {

                throw new RuntimeException(
                        "Student does not belong to this subject's academic group"
                );
            }

            Attendance attendance = attendanceRepository
                    .findByStudentIdAndLectureId(
                            item.getStudentId(),
                            request.getLectureId()
                    )
                    .orElse(new Attendance());

            attendance.setStudent(student);
            attendance.setLecture(lecture);

            try {
                attendance.setStatus(
                        AttendanceStatus.valueOf(item.getStatus().toUpperCase())
                );
            } catch (IllegalArgumentException | NullPointerException ex) {
                throw new RuntimeException(
                        "Invalid attendance status. Use PRESENT or ABSENT"
                );
            }

            records.add(attendance);
        }

        return attendanceRepository.saveAll(records);
    }

    public List<LectureAttendanceResponse> getLectureAttendance(Integer lectureId) {

        Lecture lecture = lectureRepository.findById(lectureId)
                .orElseThrow(() -> new RuntimeException("Lecture not found"));

        Subject subject = lecture.getSubject();

        List<Student> students =
        studentRepository.findByActiveTrueAndDepartmentAndYearAndSemester(
                        subject.getDepartment(),
                        subject.getYear(),
                        subject.getSemester()
                );

        List<LectureAttendanceResponse> response = new ArrayList<>();

        for (Student student : students) {

            String status = attendanceRepository
                    .findByStudentIdAndLectureId(student.getId(), lectureId)
                    .map(a -> a.getStatus().name())
                    .orElse("NOT_MARKED");

            response.add(new LectureAttendanceResponse(
                    student.getId(),
                    student.getName(),
                    student.getRollNumber(),
                    status
            ));
        }

        return response;
    }
}
