package com.abhedya.packages.domain;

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
@Table(name = "USERS")
@Getter
@Setter
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "USER_ID")
    private Long userId;
    @Column(name = "CUSTOMER_ID")
    private Long customerId;
    @Column(name = "TECHNICIAN_ID")
    private Long technicianId;
    @Column(name = "USER_FIRST_NAME")
    private String userFirstName;
    @Column(name = "USER_MIDDLE_NAME")
    private String userMiddleName;
    @Column(name = "USER_LAST_NAME")
    private String userLastName;
    @Column(name = "USER_FULL_NAME")
    private String userFullName;
    @Column(name = "USER_GENDER")
    private String userGender;
    @Column(name = "USER_EMAIL")
    private String userEmail;
    @Column(name = "USER_PASSWORD")
    private String userPassword;
    @Column(name = "USER_MOBILE_NUMBER")
    private String userMobileNumber;
    @Column(name = "USER_ROLE") 
    private String userRole;
    @Column(name = "USER_STATUS")
    private String userStatus;

    
   

}
