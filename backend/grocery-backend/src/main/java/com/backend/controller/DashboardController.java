package com.backend.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.backend.entity.Orders;
import com.backend.repository.OrdersRepository;
import com.backend.repository.ProductRepository;
import com.backend.repository.UserRepository;
import com.backend.entity.Product;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
	
	
	@GetMapping("/low-stock")
	public List<Product> lowStockProducts(){

	    return productRepository.findByQuantityLessThanEqual(5);

	}

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrdersRepository ordersRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public Map<String, Object> getDashboardData() {

        Map<String, Object> data = new HashMap<>();

        data.put("products", productRepository.count());
        data.put("orders", ordersRepository.count());
        data.put("users", userRepository.count());

        double revenue = 0;

        List<Orders> orders = ordersRepository.findAll();

        for (Orders order : orders) {

            revenue += order.getTotalPrice();

        }

        data.put("revenue", revenue);

        return data;
        
    }
}