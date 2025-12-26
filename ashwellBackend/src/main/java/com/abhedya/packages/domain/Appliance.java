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
@Table(name = "APPLIANCE")
@Getter
@Setter
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Appliance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "APPL_ID")
    private Long applId;

    @Column(name = "APPLIANCE_CATEGORY")
    private String applianceCategory;


    @Column(name = "APPLIANCE_NAME")
    private String applianceName;

    @Column(name = "APPLIANCE_TYPE")
    private String applianceType;

}
