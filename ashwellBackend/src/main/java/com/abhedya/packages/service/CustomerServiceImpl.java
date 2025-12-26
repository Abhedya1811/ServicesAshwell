package com.abhedya.packages.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.abhedya.packages.domain.Customer;
import com.abhedya.packages.repository.CustomerRepository;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

@Service
public class CustomerServiceImpl implements CustomerService {

    @Autowired
     private CustomerRepository customerRepository;

     @PersistenceContext
     private EntityManager entityManager;


    public CustomerServiceImpl(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }
    
    @Override
    public Customer getById(Long customerId) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT c FROM Customer c WHERE c.customerId = ").append(customerId);
        List<Customer> result = entityManager.createQuery(sb.toString(), Customer.class).getResultList();
        return result.stream().findFirst().orElse(null);
        
    }

    @Override
    public Customer save(Customer customer) {
        return customerRepository.save(customer);
    }

    @Override
    public Boolean deleteById(Long customerId) {
       Boolean isDeleted = false;
         if(customerRepository.existsById(customerId)){
            customerRepository.deleteById(customerId);
            isDeleted = true;
         }
         return isDeleted;
    }

    @Override
    public List<Customer> getAllCustomers() {
       StringBuilder sb = new StringBuilder();
         sb.append("SELECT c FROM Customer c");
            List<Customer> result = entityManager.createQuery(sb.toString(), Customer.class).getResultList();
            return result;
    }

   
}
