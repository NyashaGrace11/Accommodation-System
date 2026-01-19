package com.projects.midlandsparkaccommodationsystem.mapper;

import com.projects.midlandsparkaccommodationsystem.dto.ApplicationDto;
import com.projects.midlandsparkaccommodationsystem.model.Application;


public class ApplicationMapper {
//Mapping from ApplicationDto to Application Entity
    public static Application mapToApplication(ApplicationDto applicationDto){
        Application application = new Application(
                applicationDto.getFullName(),
                applicationDto.getEmail(),
                applicationDto.getPhone(),
                applicationDto.getDateOfBirth(),
                applicationDto.getStudentId(),
                applicationDto.getUniversity(),
                applicationDto.getCourse(),
                applicationDto.getYearOfStudy(),
                applicationDto.getRoomType(),
                applicationDto.getAccommodation(),
                applicationDto.getStartDate(),
                applicationDto.getDurationMonths(),
                applicationDto.getMessage()
        );
        return application;
    }
    //mapping from Application Entity to ApplicationDto
    public static ApplicationDto mapToApplicationDto(Application application){
        ApplicationDto applicationDto = new ApplicationDto(
                application.getFullName(),
                application.getEmail(),
                application.getPhone(),
                application.getDateOfBirth(),
                application.getStudentId(),
                application.getUniversity(),
                application.getCourse(),
                application.getYearOfStudy(),
                application.getRoomType(),
                application.getAccommodation(),
                application.getStartDate(),
                application.getDurationMonths(),
                application.getMessage()
        );
        return applicationDto;
    }

}
