package com.projects.midlandsparkaccommodationsystem.dto;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
public class ApplicationDto {
        private String fullName;
        private String email;
        private String phone;
        private LocalDate dateOfBirth;

        private String studentId;
        private String university;
        private String course;
        private Integer yearOfStudy;

        private String roomType;
        private String accommodation;
        private LocalDate startDate;
        private Integer durationMonths;

        private String message;

    public ApplicationDto(String fullName, String email, String phone, LocalDate dateOfBirth, String studentId, String university, String course, Integer yearOfStudy, String roomType, String accommodation, LocalDate startDate, Integer durationMonths, String message) {
        this.fullName = fullName;
        this.email = email;
        this.phone = phone;
        this.dateOfBirth = dateOfBirth;
        this.studentId = studentId;
        this.university = university;
        this.course = course;
        this.yearOfStudy = yearOfStudy;
        this.roomType = roomType;
        this.accommodation = accommodation;
        this.startDate = startDate;
        this.durationMonths = durationMonths;
        this.message = message;
    }
}


