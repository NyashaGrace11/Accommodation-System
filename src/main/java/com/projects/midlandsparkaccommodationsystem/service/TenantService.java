package com.projects.midlandsparkaccommodationsystem.service;

import com.projects.midlandsparkaccommodationsystem.model.Tenant;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public interface TenantService {
    List<Tenant> getAllTenants();
}
