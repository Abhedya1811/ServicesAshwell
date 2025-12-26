package com.abhedya.packages.dao;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ApplianceDao {

    private Long applianceId;


    private Long customerId;

   
    private String applianceCategory;

  
    private String applianceSubCategory;

 
    private String applianceName;

    private String applianceType;


   
    private String applianceBrand;


    private String applianceModel;

  
    private String applianceSerialNumber;

 
    private String applianceWarrantyPeriod;

 
    private String appliancePurchaseDate;

   
    private Double appliancePrice;

    private String applianceStatus; 


    private Byte applianceImage;
    

    private String applianceDescription; 

}
