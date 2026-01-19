package com.projects.midlandsparkaccommodationsystem.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Personal Info
    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String phone;

    private LocalDate dateOfBirth;

    // Student Info
    @Column(nullable = false)
    private String studentId;

    private String university;
    private String course;
    private Integer yearOfStudy;

    // Accommodation Info
    private String roomType;
    private String accommodation;
    private LocalDate startDate;
    private Integer durationMonths;

    // Additional
    @Column(length = 500)
    private String message;

    // System Info
    private String status = "PENDING";

    @CreationTimestamp
    private LocalDateTime appliedAt=LocalDateTime.now();

    public Application(String fullName, String email, String phone, LocalDate dateOfBirth, String studentId, String university, String course, Integer yearOfStudy, String roomType, String accommodation, LocalDate startDate, Integer durationMonths, String message) {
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
