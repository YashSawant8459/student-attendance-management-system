package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Lecture;
import com.example.studentmanagement.entity.Subject;
import com.example.studentmanagement.repository.LectureRepository;
import com.example.studentmanagement.repository.SubjectRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class LectureService {

    private final LectureRepository lectureRepository;
    private final SubjectRepository subjectRepository;

    public LectureService(
            LectureRepository lectureRepository,
            SubjectRepository subjectRepository) {
        this.lectureRepository = lectureRepository;
        this.subjectRepository = subjectRepository;
    }

    public List<Lecture> getAllLectures() {
        return lectureRepository.findByActiveTrue();
    }

    public Lecture addLecture(Lecture lecture) {

        if (lecture.getSubject() == null ||
                lecture.getSubject().getId() == null) {
            throw new RuntimeException("Subject is required");
        }

        Subject subject = subjectRepository.findById(
                lecture.getSubject().getId()
        ).orElseThrow(() -> new RuntimeException("Subject not found"));

        if (!subject.isActive()) {
            throw new RuntimeException(
                    "Cannot create a lecture for a deactivated subject"
            );
        }

        lecture.setSubject(subject);
        lecture.setActive(true);

        return lectureRepository.save(lecture);
    }

    @Transactional
    public void deleteLecture(Integer id) {
        Lecture lecture = lectureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lecture not found"));

        lecture.setActive(false);
        lectureRepository.save(lecture);
    }
}