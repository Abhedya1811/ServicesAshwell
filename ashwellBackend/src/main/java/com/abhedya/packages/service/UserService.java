package com.abhedya.packages.service;

import java.util.List;


import com.abhedya.packages.domain.User;


public interface UserService {
            
    User getById(Long userId);
    User save(User user);
    Boolean deleteById(Long userId);
    List<User> getAllUsers();
    User findByEmail(String email);

}
