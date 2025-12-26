package com.abhedya.packages.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import com.abhedya.packages.domain.Appliance;

@Repository
public interface ApplianceRepository extends JpaRepository<Appliance, Long>,  JpaSpecificationExecutor<Appliance> {


}
