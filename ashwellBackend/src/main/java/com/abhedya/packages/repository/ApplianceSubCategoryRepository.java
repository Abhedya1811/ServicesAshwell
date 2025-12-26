package com.abhedya.packages.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import com.abhedya.packages.domain.ApplianceSubCategory;
import com.abhedya.packages.domain.ApplianceSubCategoryPk;

@Repository
public interface ApplianceSubCategoryRepository extends JpaRepository<ApplianceSubCategory, ApplianceSubCategoryPk>,  JpaSpecificationExecutor<ApplianceSubCategory>{

}
