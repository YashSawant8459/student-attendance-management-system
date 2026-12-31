
package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    List<Student> findByActiveTrue();

    List<Student> findByActiveTrueAndDepartmentAndYearAndSemester(
            String department,
            Integer year,
            Integer semester
    );

    List<Student> findByDepartmentAndYearAndSemester(
            String department,
            Integer year,
            Integer semester
    );

    Student findByRollNumberAndEmail(
            String rollNumber,
            String email
    );
}
