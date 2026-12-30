
package com.example.studentmanagement.dto;

public class LectureAttendanceResponse {

    private Integer studentId;
    private String studentName;
    private String rollNumber;
    private String status;

    public LectureAttendanceResponse(
            Integer studentId,
            String studentName,
            String rollNumber,
            String status) {

        this.studentId = studentId;
        this.studentName = studentName;
        this.rollNumber = rollNumber;
        this.status = status;
    }

    public Integer getStudentId() {
        return studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public String getRollNumber() {
        return rollNumber;
    }

    public String getStatus() {
        return status;
    }
}
