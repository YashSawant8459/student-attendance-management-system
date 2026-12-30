
package com.example.studentmanagement.dto;

import java.util.List;

public class AttendanceRequest {

    private Integer lectureId;
    private List<StudentAttendance> attendanceList;

    public Integer getLectureId() {
        return lectureId;
    }

    public void setLectureId(Integer lectureId) {
        this.lectureId = lectureId;
    }

    public List<StudentAttendance> getAttendanceList() {
        return attendanceList;
    }

    public void setAttendanceList(List<StudentAttendance> attendanceList) {
        this.attendanceList = attendanceList;
    }

    public static class StudentAttendance {

        private Integer studentId;
        private String status;

        public Integer getStudentId() {
            return studentId;
        }

        public void setStudentId(Integer studentId) {
            this.studentId = studentId;
        }

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}
