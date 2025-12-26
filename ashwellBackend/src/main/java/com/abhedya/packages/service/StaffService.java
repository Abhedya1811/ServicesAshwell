package com.abhedya.packages.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.abhedya.packages.domain.Staff;

@Service
public interface StaffService {
    Staff getById(Long staffId);
    Staff save(Staff staff);
    Boolean deleteById(Long staffId);
    List<Staff> getAllStaffs();

}
