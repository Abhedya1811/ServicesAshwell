package com.abhedya.packages.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.abhedya.packages.domain.Appliance;
import com.abhedya.packages.repository.ApplianceRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

@Service
public class ApplianceServiceImpl implements ApplianceService {

    @Autowired
    ApplianceRepository applianceRepository;

    @PersistenceContext
    EntityManager entityManager;

    public ApplianceServiceImpl(ApplianceRepository applianceRepository) {
        this.applianceRepository = applianceRepository;
    }

    @Override
    public Appliance getById(Long applianceId) {
        Appliance appliance = applianceRepository.findById(applianceId).orElse(null);
        if (appliance != null) {
            return appliance;
        } else {
            return null;
        }
    }

    @Override
    public Appliance save(Appliance appliance) {
        Appliance savedAppliance = applianceRepository.save(appliance);
        return savedAppliance;

 
    }

    @Override
    public Boolean deleteById(Long applianceId) {
        Boolean isDeleted = false;
        if (applianceRepository.existsById(applianceId)) {
            applianceRepository.deleteById(applianceId);
            isDeleted = true;
        }
        return isDeleted;
    }

    @Override
    public List<Appliance> getAllAppliances() {
      StringBuilder sb = new StringBuilder();
        sb.append("SELECT a FROM Appliance a");
           List<Appliance> result = entityManager.createQuery(sb.toString(), Appliance.class).getResultList();
           return result;
    }



}
