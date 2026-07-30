package com.backend.controller;

import java.time.LocalDate;
import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.backend.entity.Orders;
import com.backend.entity.Product;
import com.backend.repository.OrdersRepository;
import com.backend.repository.ProductRepository;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/orders")
public class OrdersController {

    @Autowired
    private OrdersRepository ordersRepository;

    @Autowired
    private ProductRepository productRepository;

    // ===============================
    // GET ALL ORDERS (ADMIN)
    // ===============================
    @GetMapping("/all")
    public List<Orders> getAllOrders() {
        return ordersRepository.findAll();
    }

    // ===============================
    // RECENT ORDERS
    // ===============================
    @GetMapping("/recent")
    public List<Orders> recentOrders() {

        List<Orders> list = ordersRepository.findAll();

        Collections.reverse(list);

        if (list.size() > 5) {
            return list.subList(0, 5);
        }

        return list;
    }

    // ===============================
    // USER ORDERS
    // ===============================
    @GetMapping("/{email}")
    public List<Orders> getOrdersByUser(@PathVariable String email) {
        return ordersRepository.findByUserEmail(email);
    }

    // ===============================
    // PLACE ORDER
    // ===============================
    @PostMapping("/place")
    public Orders placeOrder(@RequestBody Orders order) {

        // Default Status
        order.setStatus("Pending");

        // Order Date
        order.setOrderDate(LocalDate.now());

        // Estimated Delivery
        order.setEstimatedDelivery(LocalDate.now().plusDays(4));

        Product product = productRepository.findByName(order.getProductName());

        if (product == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Product not found");
        }

        if (product.getQuantity() <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Out of Stock");
        }

        if (product.getQuantity() < order.getQuantity()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Not enough stock");
        }

        // Reduce Product Stock
        product.setQuantity(product.getQuantity() - order.getQuantity());
        productRepository.save(product);

        // Save Order
        return ordersRepository.save(order);
    }

    // ===============================
    // UPDATE STATUS
    // ===============================
    @PutMapping("/status/{id}")
    public Orders updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        Orders order = ordersRepository.findById(id).orElse(null);

        if (order == null) {
            return null;
        }

        order.setStatus(status);

        return ordersRepository.save(order);
    }

    // ===============================
    // DELETE ORDER
    // ===============================
    @DeleteMapping("/{id}")
    public String deleteOrder(@PathVariable Long id) {

        ordersRepository.deleteById(id);

        return "Order Deleted Successfully";
    }
}