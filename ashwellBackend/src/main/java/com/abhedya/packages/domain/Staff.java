package com.abhedya.packages.domain;

import java.sql.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Table(name = "STAFF")
@Getter
@Setter
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Staff {

    @Id
    @Column(name = "STAFF_ID")
    private Long staffId;
    @Column(name = "STAFF_FIRST_NAME")
    private String staffFirstName;
    @Column(name = "STAFF_MIDDLE_NAME")
    private String staffMiddleName;
    @Column(name = "STAFF_LAST_NAME")
    private String staffLastName;
    @Column(name = "STAFF_FULL_NAME")
    private String staffFullName;
    @Column(name = "STAFF_GENDER")
    private String staffGender;
    @Column(name = "STAFF_DOB")
    private Date staffDob;
    @Column(name = "STAFF_JOINING_DATE")
    private Date staffJoiningDate;
    @Column(name = "STAFF_SIGN_BINARY")
    private byte[] staffSignBinary;
    @Column(name = "STAFF_PHOTO_CONTENT_TYPE")
    private String staffPhotoContentType;
    @Column(name = "STAFF_PHOTO_SIZE")
    private Integer staffPhotoSize;
    @Column(name = "STAFF_PHOTO_FILE_NAME")
    private String staffPhotoFileName;
    @Column(name = "STAFF_PHOTO_BINARY")
    private byte[] staffPhotoBinary;
    @Column(name = "STAFF_SIGN_SIZE")  
    private Integer staffSignSize;
    @Column(name = "STAFF_SIGN_FILE_NAME")
    private String staffSignFileName;
    @Column(name = "STAFF_ADDRESS")
    private String staffAddress;
    @Column(name = "STAFF_CITY")
    private String staffCity;
    @Column(name = "STAFF_STATE")
    private String staffState;
    @Column(name = "STAFF_COUNTRY")
    private String staffCountry;
    @Column(name = "STAFF_PINCODE")
    private String staffPincode;

    @Column(name = "STAFF_EMAIL")
    private String staffEmail;
    @Column(name = "STAFF_MOBILE_NUMBER")
    private String staffMobileNumber;
    @Column(name = "STAFF_ROLE")
    private String staffRole;
    @Column(name = "STAFF_STATUS")
    private String staffStatus;
    

}
