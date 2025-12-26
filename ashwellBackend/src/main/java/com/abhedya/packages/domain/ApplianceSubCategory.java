package com.abhedya.packages.domain;


import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;

import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Table(name = "APPLIANCESubCATEGORY",uniqueConstraints = @UniqueConstraint(columnNames = {"APPL_ID", "APPLSUB_ID"}))
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@IdClass(ApplianceSubCategoryPk.class)
public class ApplianceSubCategory {
    @Id
    @Column(name = "APPLSUB_ID")
    private Long applSubId;

    @Id
    @Column(name = "APPL_ID")
    private Long applId;

    @Column(name = "CUSTOMER_ID")
    private Long customerId;


    @Column(name = "APPLIANCE_SUB_BRAND")
     private String applianceSubBrand;

        @Column(name = "APPLIANCE_SUB_MODEL")
     private String applianceSubModel;
 
        @Column(name = "APPLIANCE_SUB_SERIAL_NUMBER")
     private String applianceSubSerialNumber;
 
      @Column(name = "APPLIANCE_SUB_WARRANTY_PERIOD")    
     private String applianceSubWarrantyPeriod;
 
    @Column(name = "APPLIANCE_SUB_PURCHASE_DATE")    
     private LocalDateTime applianceSubPurchaseDate;
 
    @Column(name = "APPLIANCE_SUB_PRICE")
     private Double applianceSubPrice;
 
     @Column(name = "APPLIANCE_SUB_STATUS")
     private String applianceSubStatus; 

     @Lob
    @Column(name = "APPLIANCE_SUB_IMAGE")
     private byte[] applianceSubImage;
     
     @Column(name = "APPLIANCE_SUB_IMAGE_TYPE")
     private String applianceSubImageType;
     
     @Column(name = "APPLIANCE_SUB_IMAGE_FILE_NAME")
     private String applianceSubImageFileName;

    @Column(name = "APPLIANCE_SUB_DESCRIPTION")
     private String applianceSubDescription;

     public boolean isPrimaryKeySet() {
      return this.applSubId != null && this.applId != null;
  }


}
