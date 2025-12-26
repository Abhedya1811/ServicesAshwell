package com.abhedya.packages.service;



import java.util.List;

import com.abhedya.packages.domain.Appliance;


public interface ApplianceService {
    Appliance getById(Long applianceId);
    Appliance save(Appliance appliance);
    Boolean deleteById(Long applianceId);
    List<Appliance> getAllAppliances();

}
