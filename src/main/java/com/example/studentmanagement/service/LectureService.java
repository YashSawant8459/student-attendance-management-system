
package com.example.studentmanagement.service;

import com.example.studentmanagement.entity.Lecture;
import com.example.studentmanagement.repository.LectureRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LectureService {

    private final LectureRepository lectureRepository;

    public LectureService(LectureRepository lectureRepository) {
        this.lectureRepository = lectureRepository;
    }

    public List<Lecture> getAllLectures() {
        return lectureRepository.findAll();
    }

    public Lecture addLecture(Lecture lecture) {
        return lectureRepository.save(lecture);
    }

    public void deleteLecture(Integer id) {
        lectureRepository.deleteById(id);
    }
}
