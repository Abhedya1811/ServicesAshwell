package com.abhedya.packages.dao;

import java.sql.Date;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CustomerDao {

    private Long customerId;
    private String customerFirstName;
    private String customerMiddleName;
    private String customerLastName;
    private String customerFullName;
    private String customerGender;
    private Date customerDob;
    private Integer customerAge;
    private String customerAadhar;
    private String customerPan;
    private String customerEmail;
    private Date customerRegistrationDate;
    private String customerPhone;
    private String customerAddress;
    private String customerCity;
    private String customerState;
    private String customerCountry; 
    private String customerZip; 


}
