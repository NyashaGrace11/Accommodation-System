package com.projects.midlandsparkaccommodationsystem.service;

import com.projects.midlandsparkaccommodationsystem.dto.ApplicationDto;
import com.projects.midlandsparkaccommodationsystem.model.Application;

import java.util.List;

public interface ApplicationService {

    // Save an application
    ApplicationDto saveApplication(ApplicationDto applicationDto);

    // Get all applications (for admin view)
    List<ApplicationDto> getAllApplications();

    //Approve Application method
    void approveApplication(Long id);

    //Reject Application method
    void rejectApplication(Long id);

    //Get pending applications
    List<ApplicationDto> getPendingApplications();



}
