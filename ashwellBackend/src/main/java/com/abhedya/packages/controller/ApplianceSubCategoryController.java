package com.abhedya.packages.controller;

import org.apache.catalina.connector.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.abhedya.packages.dao.ApplianceSubCategoryDao;
import com.abhedya.packages.domain.ApplianceSubCategory;
import com.abhedya.packages.service.ApplianceSubCategoryService;
import com.abhedya.packages.util.LocalDateFormatUtils;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;

import java.io.IOException;
import java.sql.Date;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/appliance-subcategories")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplianceSubCategoryController {

    @Autowired
    private ApplianceSubCategoryService applianceSubCategoryService;

    // Get ApplianceSubCategory by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApplianceSubCategory> getApplianceSubCategoryById(@PathVariable Long id) {
        ApplianceSubCategory applianceSubCategory = new ApplianceSubCategory();
        if (applianceSubCategory != null) {
            return ResponseEntity.ok(applianceSubCategory);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping(
        consumes = MediaType.APPLICATION_JSON_VALUE,
        produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> addApplianceSubCategory(@RequestBody String applianceDataJson) throws IOException {
    
        Gson gson = new GsonBuilder()
                .registerTypeAdapter(LocalDate.class, new LocalDateFormatUtils())
                .registerTypeAdapter(LocalDateTime.class, new LocalDateFormatUtils())
                .create();
    
        ApplianceSubCategoryDao applianceSubCategoryDao =
                gson.fromJson(applianceDataJson, ApplianceSubCategoryDao.class);
    
        ApplianceSubCategory savedApplianceSubCategory =
                applianceSubCategoryService.save(applianceSubCategoryDao);
    
        String response;
        if (savedApplianceSubCategory != null) {
            response = "Appliance Sub Category saved successfully.";
        } else {
            response = "Failed to save Appliance Sub Category.";
        }
    
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    

    // Delete an ApplianceSubCategory by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplianceSubCategory(@PathVariable Long id) {
        Boolean isDeleted = applianceSubCategoryService.deleteById(id);
        if (isDeleted) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

   
    @GetMapping
    public ResponseEntity<List<ApplianceSubCategory>> getAllApplianceSubCategories() {
        List<ApplianceSubCategory> applianceSubCategories = applianceSubCategoryService.getAllApplianceSubCategories();
        return ResponseEntity.ok(applianceSubCategories);
    }
}