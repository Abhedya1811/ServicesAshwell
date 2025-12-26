package com.abhedya.packages.service;

import java.util.List;

import com.abhedya.packages.domain.ApplianceSubCategory;

public interface ApplianceSubCategoryService {
      ApplianceSubCategory getById(Long applSubCatId,Long applId);
      ApplianceSubCategory save(ApplianceSubCategory applianceSubCategory);
      ApplianceSubCategory save(com.abhedya.packages.dao.ApplianceSubCategoryDao applianceSubCategoryDao);
      Boolean deleteById(Long applSubCatId);
    List<ApplianceSubCategory> getAllApplianceSubCategories();


}
