package com.abhedya.packages.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.abhedya.packages.domain.User;
import com.abhedya.packages.repository.UserRepository;
import com.abhedya.packages.util.Restriction;
import com.abhedya.packages.util.Restrictions;
import com.abhedya.packages.util.SearchMode;
import com.abhedya.packages.util.SearchSpecifications;
import com.abhedya.packages.util.SearchTemplate;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    UserRepository userRepository;
    @Override
    public User getById(Long userId) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getById'");
    }

    @Override
    public User save(User user) {
       return userRepository.save(user);
    }

    @Override
    public Boolean deleteById(Long userId) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'deleteById'");
    }

    @Override
    public List<User> getAllUsers() {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getAllUsers'");
    }

    @Override
    public User findByEmail(String email) {
        SearchTemplate st = new SearchTemplate().setSearchMode(SearchMode.EQUALS);
        st.addCriterion(Restrictions.eq("userEmail", email));
        List<User> users = userRepository.findAll(SearchSpecifications.bySearchTemplate(st));
        return users.isEmpty() ? null : users.get(0);
    }
    

}
