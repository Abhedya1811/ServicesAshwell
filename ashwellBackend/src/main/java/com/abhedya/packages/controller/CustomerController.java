package com.abhedya.packages.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abhedya.packages.domain.Customer;
import com.abhedya.packages.service.CustomerService;

import java.sql.Date;


import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/customers")
@CrossOrigin(origins = "http://localhost:5173")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @GetMapping("/{id}")
    public ResponseEntity<Customer> getCustomerById(@PathVariable Long id) {

        Customer customer = customerService.getById(id);
        if (customer != null) {
            return ResponseEntity.ok(customer);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
        @PostMapping
        public ResponseEntity<Customer> addCustomer(@RequestBody Customer customer) {
            customer.setCustomerFullName(
                (customer.getCustomerFirstName() !=  null ? customer.getCustomerFirstName() + " "  : "")+
                (customer.getCustomerMiddleName() != null ? customer.getCustomerMiddleName() + " " : "") +
                (customer.getCustomerLastName() != null ? customer.getCustomerLastName() : "")
            );
            customer.setCustomerDob(customer.getCustomerDob());
            customer.setCustomerRegistrationDate(new Date(System.currentTimeMillis()));
            Customer savedCustomer = customerService.save(customer);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedCustomer);
        }
        
        @DeleteMapping("/{id}")
        public ResponseEntity<Customer> deleteCustomer(@PathVariable Long id) {
            Boolean isDeleted = customerService.deleteById(id);
            if (isDeleted) {
                return ResponseEntity.ok().build();
            } else {
                return ResponseEntity.notFound().build();
            }
        }
        




    
   



}
