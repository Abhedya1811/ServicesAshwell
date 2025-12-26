package com.abhedya.packages.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.abhedya.packages.domain.Staff;
import com.abhedya.packages.repository.StaffRepository;

import jakarta.persistence.EntityManager;
@Service
public class StaffServiceImpl implements StaffService {

    @Autowired
    private StaffRepository staffRepository;

    @Autowired
    private EntityManager entityManager;

    @Override
    public Staff getById(Long staffId) {
       StringBuilder sb = new StringBuilder();
         sb.append("SELECT s FROM Staff s WHERE s.staffId = ").append(staffId);
            List<Staff> result = entityManager.createQuery(sb.toString(), Staff.class).getResultList();
            return result.stream().findFirst().orElse(null);

    }

    @Override
    public Staff save(Staff staff) {
        return staffRepository.save(staff);
    }

    @Override
    public Boolean deleteById(Long staffId) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'deleteById'");
    }

    @Override
    public List<Staff> getAllStaffs() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getAllStaffs'");
    }


}
