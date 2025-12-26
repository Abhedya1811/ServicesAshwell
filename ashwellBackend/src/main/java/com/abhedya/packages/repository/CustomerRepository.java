package com.abhedya.packages.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import com.abhedya.packages.domain.Customer;
import java.util.List;


@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long>,  JpaSpecificationExecutor<Customer> {


    List<Customer> findByCustomerEmail(String customerEmail);
    List<Customer> findByCustomerPhone(String customerPhone);
    
    



}
