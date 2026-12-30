package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Lecture;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LectureRepository extends JpaRepository<Lecture, Integer> {

    long countBySubjectId(Integer subjectId);
}