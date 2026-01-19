package com.projects.midlandsparkaccommodationsystem.repository;

import com.projects.midlandsparkaccommodationsystem.model.Tenant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TenantRepository extends JpaRepository<Tenant,Long> {

}
