package com.abhedya.packages.service;

import java.util.List;

import com.abhedya.packages.domain.Customer;

public interface CustomerService {
    
    Customer getById(Long customerId);
    Customer save(Customer customer);
    Boolean deleteById(Long customerId);
    List<Customer> getAllCustomers();

}
