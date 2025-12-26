package com.abhedya.packages.service;

import java.io.IOException;
import java.util.Base64;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.abhedya.packages.dao.ApplianceSubCategoryDao;
import com.abhedya.packages.domain.ApplianceSubCategory;
import com.abhedya.packages.domain.ApplianceSubCategoryPk;
import com.abhedya.packages.repository.ApplianceSubCategoryRepository;
import com.abhedya.packages.util.genericDao;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

@Service
public class ApplianceSubCategoryServiceImpl implements ApplianceSubCategoryService {
  @Autowired
    private ApplianceSubCategoryRepository applianceSubCategoryRepository;

    @PersistenceContext
    private EntityManager entityManager;

    public ApplianceSubCategoryServiceImpl(ApplianceSubCategoryRepository applianceSubCategoryRepository) {
        this.applianceSubCategoryRepository = applianceSubCategoryRepository;
    }
    
  
 
    @Override
    public ApplianceSubCategory getById(Long applSubCatId,Long applId) {
        ApplianceSubCategoryPk pk = new ApplianceSubCategoryPk(applSubCatId, applId);
    return applianceSubCategoryRepository.findById(pk).orElse(null);
    }

    @Override
    public ApplianceSubCategory save(ApplianceSubCategory applianceSubCategory) {
        if(!applianceSubCategory.isPrimaryKeySet()){
            Map<String, Object> params = Map.of("applId", applianceSubCategory.getApplId());

            Long nextKey = genericDao.getInstance().getNextKey(
                ApplianceSubCategory.class,
                "applSubId",
                Map.of("applId", applianceSubCategory.getApplId())   
        );                            
        applianceSubCategory.setApplSubId(nextKey); 
        }

        return applianceSubCategoryRepository.save(applianceSubCategory);
    }

    @Override
    public Boolean deleteById(Long applSubCatId) {
        // if (applianceSubCategoryRepository.existsById(applSubCatId)) {
        //     applianceSubCategoryRepository.deleteById(applSubCatId);
        //     return true;
        // }
        return false;
    }
    @Override
    public List<ApplianceSubCategory> getAllApplianceSubCategories() {
        String query = "SELECT asc FROM ApplianceSubCategory asc";
        return entityManager.createQuery(query, ApplianceSubCategory.class).getResultList();
    }


    @Override
    public ApplianceSubCategory save(ApplianceSubCategoryDao applianceSubCategoryDao) {
                // ✅ Step 1: Map DAO (data object) → Entity
        ApplianceSubCategory applianceSubCategory = new ApplianceSubCategory();                
        applianceSubCategory.setApplId(applianceSubCategoryDao.getApplId());
        applianceSubCategory.setApplianceSubBrand(applianceSubCategoryDao.getApplianceSubBrand());
        applianceSubCategory.setApplianceSubModel(applianceSubCategoryDao.getApplianceSubModel());
        applianceSubCategory.setApplianceSubSerialNumber(applianceSubCategoryDao.getApplianceSubSerialNumber());
        applianceSubCategory.setApplianceSubPurchaseDate(applianceSubCategoryDao.getApplianceSubPurchaseDate());
        applianceSubCategory.setApplianceSubPrice(applianceSubCategoryDao.getApplianceSubPrice());
        applianceSubCategory.setApplianceSubDescription(applianceSubCategoryDao.getApplianceSubDescription());
        if (applianceSubCategoryDao.getApplianceSubImage() != null && !applianceSubCategoryDao.getApplianceSubImage().isEmpty()) {
            String base64 = applianceSubCategoryDao.getApplianceSubImage();  
          
            if (base64.contains(",")) {
                base64 = base64.substring(base64.indexOf(",") + 1);
            }
            byte[] imageBytes = Base64.getDecoder().decode(base64);
            applianceSubCategory.setApplianceSubImage(imageBytes);
            applianceSubCategory.setApplianceSubImageFileName(applianceSubCategoryDao.getApplianceSubImageFileName());
            applianceSubCategory.setApplianceSubImageType(applianceSubCategoryDao.getApplianceSubImageType());
        }



        return this.save(applianceSubCategory);
    }

}
