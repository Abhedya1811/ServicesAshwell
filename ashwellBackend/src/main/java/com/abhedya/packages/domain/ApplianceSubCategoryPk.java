package com.abhedya.packages.domain;

import java.io.Serializable;
import java.util.Objects;


public class ApplianceSubCategoryPk implements Serializable {
    private Long applSubId;
    private Long applId;

    public ApplianceSubCategoryPk() {
    }   
    public ApplianceSubCategoryPk(Long applSubId, Long applId) {
        this.applSubId = applSubId;
        this.applId = applId;
    }

    public Long getApplSubId() {
        return applSubId;
    }       
    public void setApplSubId(Long applSubId) {
        this.applSubId = applSubId;
    }
    public Long getApplId() {
        return applId;
    }
    public void setApplId(Long applId) {
        this.applId = applId;
    }
  
    
    @Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (o == null || getClass() != o.getClass()) return false;
    ApplianceSubCategoryPk that = (ApplianceSubCategoryPk) o;
    return Objects.equals(applSubId, that.applSubId) &&
           Objects.equals(applId, that.applId);
}

@Override
public int hashCode() {
    return Objects.hash(applSubId, applId);
}


}
