package com.abhedya.packages.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abhedya.packages.domain.Appliance;
import com.abhedya.packages.service.ApplianceService;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/appliances")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplianceController {

    @Autowired
    private ApplianceService applianceService;

    @GetMapping("/{id}")
    public ResponseEntity<Appliance> getApplianceById(@PathVariable Long id) {
        Appliance appliance = applianceService.getById(id);
        if (appliance != null) {
            return ResponseEntity.ok(appliance);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<Appliance> addAppliance(@RequestBody Appliance appliance) {
        Appliance savedAppliance = applianceService.save(appliance);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedAppliance);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAppliance(@PathVariable Long id) {
        Boolean isDeleted = applianceService.deleteById(id);
        if (isDeleted) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @GetMapping("/allAppliances")
    public ResponseEntity<List<Appliance>> getMethodName() {
       List<Appliance> apl =  applianceService.getAllAppliances();
        return ResponseEntity.ok(apl);
    }
    






}
