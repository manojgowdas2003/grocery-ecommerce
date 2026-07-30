package com.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.backend.entity.Address;
import com.backend.repository.AddressRepository;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/address")
public class AddressController {

    @Autowired
    private AddressRepository addressRepository;

    // Save or Update Address
    @PostMapping("/save")
    public Address saveAddress(@RequestBody Address address) {

        Address existing = addressRepository.findByUserEmail(address.getUserEmail());

        if (existing != null) {

            existing.setFullName(address.getFullName());
            existing.setMobileNumber(address.getMobileNumber());
            existing.setHouseNo(address.getHouseNo());
            existing.setArea(address.getArea());
            existing.setCity(address.getCity());
            existing.setState(address.getState());
            existing.setPincode(address.getPincode());

            return addressRepository.save(existing);
        }

        return addressRepository.save(address);
    }

    // Get Address
    @GetMapping("/{email}")
    public Address getAddress(@PathVariable String email) {

        return addressRepository.findByUserEmail(email);
    }
}