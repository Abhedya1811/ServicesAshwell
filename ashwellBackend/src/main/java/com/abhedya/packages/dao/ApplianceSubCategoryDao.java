package com.abhedya.packages.dao;

import java.sql.Date;
import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ApplianceSubCategoryDao {

    private Long applSubId;
    private Long applId;
    private Long customerId;
    private String applianceSubBrand;
    private String applianceSubModel;
    private String applianceSubSerialNumber;
    private String applianceSubWarrantyPeriod;
    private LocalDateTime applianceSubPurchaseDate;
    private Double applianceSubPrice;
    private String applianceSubStatus;
    private String applianceSubImage;
    private String applianceSubImageType;
    private String applianceSubImageFileName;
    private String applianceSubDescription;

    

}