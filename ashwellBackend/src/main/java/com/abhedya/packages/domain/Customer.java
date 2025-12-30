package com.abhedya.packages.domain;

import java.sql.Date;
import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Entity 
@Table(name = "CUSTOMER")
@Getter
@Setter
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "CUSTOMER_ID")
    private Long customerId;

    @Column(name = "CUSTOMER_FIRST_NAME")
    private String customerFirstName;

    @Column(name = "CUSTOMER_MIDDLE_NAME")  
    private String customerMiddleName;

    @Column(name = "CUSTOMER_LAST_NAME")
    private String customerLastName;

    @Column(name = "CUSTOMER_FULL_NAME")
    private String customerFullName;

    @Column (name = "CUSTOMER_GENDER")
    private String customerGender;

   @Column(name = "CUSTOMER_DOB")
   @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")
    private LocalDate customerDob;

    @Column(name = "CUSTOMER_AGE")
    private Integer customerAge;

    @Column(name = "CUSTOMER_AADHAR")
    private String customerAadhar;

    @Column(name = "CUSTOMER_PAN")
    private String customerPan;

    @Column(name = "CUSTOMER_EMAIL")    
    private String customerEmail; 

    @Column(name = "CUSTOMER_REGISTRATION_DATE")  
    private Date customerRegistrationDate;

    @Column(name = "CUSTOMER_PHONE")
    private String customerPhone;

    @Column(name = "CUSTOMER_ADDRESS")
    private String customerAddress;

    @Column(name = "CUSTOMER_CITY")
    private String customerCity;

    @Column(name = "CUSTOMER_STATE")
    private String customerState;

    @Column(name = "CUSTOMER_COUNTRY")
    private String customerCountry; 

    @Column(name = "CUSTOMER_ZIP")
    private String customerZip; 


    
}
