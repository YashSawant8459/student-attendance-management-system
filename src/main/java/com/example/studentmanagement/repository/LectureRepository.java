package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Lecture;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LectureRepository extends JpaRepository<Lecture, Integer> {

    long countBySubjectId(Integer subjectId);

    List<Lecture> findByActiveTrue();

    List<Lecture> findByActiveTrueAndSubjectId(Integer subjectId);
    long countBySubjectIdAndActiveTrue(Integer subjectId);
}