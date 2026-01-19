package com.projects.midlandsparkaccommodationsystem.controller;

import com.projects.midlandsparkaccommodationsystem.dto.ApplicationDto;
import com.projects.midlandsparkaccommodationsystem.service.ApplicationService;
import com.projects.midlandsparkaccommodationsystem.service.TenantService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import java.util.List;

@Controller
public class AdminController {

    private final TenantService tenantService;

    public AdminController(ApplicationService applicationService, TenantService tenantService) {
        this.applicationService = applicationService;
        this.tenantService = tenantService;
    }
    private final ApplicationService applicationService;

    @GetMapping("/admin/applications")
    public String viewApplications(Model model){
        List<ApplicationDto> applications = applicationService.getAllApplications();
        model.addAttribute("allApplications", applications);
        return "admin";
    }

    @GetMapping("/admin")
    public String adminPage(Model model) {
    //model to show pending applications
        model.addAttribute(
                "applications",
                applicationService.getPendingApplications()
        );

    //model to show all tenants
        model.addAttribute(
                "approvedTenants",
                tenantService.getAllTenants()
        );

        return "admin";
    }


    @GetMapping("/apply")
    public String showApplicationForm(Model model){
        model.addAttribute("applying", new ApplicationDto());
        return "apply";

    }

    @PostMapping("/apply")
    public String saveApplication( @ModelAttribute("application") ApplicationDto applicationDto){
        applicationService.saveApplication(applicationDto);
        return "redirect:/admin/applications";
    }
    //handler methode to approve application
    @PostMapping("/admin/applications/{id}/approve")
    public String approve(@PathVariable Long id) {
        applicationService.approveApplication(id);
        return "redirect:/admin";
    }
    //handler method to reject application
    @PostMapping("/admin/applications/{id}/reject")
    public String reject(@PathVariable Long id) {
        applicationService.rejectApplication(id);
        return "redirect:/admin";
    }




}
