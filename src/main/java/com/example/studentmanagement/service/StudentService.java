
package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.repository.StudentRepository;
import com.example.studentmanagement.repository.AppUserRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final AppUserRepository appUserRepository;

    public StudentService(
            StudentRepository studentRepository,
            AppUserRepository appUserRepository) {
        this.studentRepository = studentRepository;
        this.appUserRepository = appUserRepository;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findByActiveTrue();
    }

    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    public Student updateStudent(int id, Student updatedStudent) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        student.setName(updatedStudent.getName());
        student.setEmail(updatedStudent.getEmail());
        student.setRollNumber(updatedStudent.getRollNumber());
        student.setDepartment(updatedStudent.getDepartment());
        student.setYear(updatedStudent.getYear());

        return studentRepository.save(student);
    }

    @Transactional
    public void deleteStudent(int id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found"));
    
        student.setActive(false);
        studentRepository.save(student);
    }

    public List<Student> getStudentsByAcademicGroup(
        String department,
        Integer year,
        Integer semester) {

    return studentRepository.findByActiveTrueAndDepartmentAndYearAndSemester(
            department,
            year,
            semester
    );
}
}
