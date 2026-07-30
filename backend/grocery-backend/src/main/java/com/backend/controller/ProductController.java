package com.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.backend.entity.Product;
import com.backend.repository.ProductRepository;

@CrossOrigin(origins = "*")

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    // ADD PRODUCT API
    @PostMapping("/add")
    public Product addProduct(
            @RequestBody Product product
    ) {

        return productRepository.save(product);
    }

    // DELETE PRODUCT API
    @DeleteMapping("/delete/{id}")
    public String deleteProduct(
            @PathVariable Long id
    ) {

        productRepository.deleteById(id);

        return "Product deleted";
    }

    // UPDATE PRODUCT API
    @PutMapping("/update/{id}")
    public Product updateProduct(

            @PathVariable Long id,

            @RequestBody Product updatedProduct
    ) {

        Product product =
                productRepository.findById(id)
                .orElse(null);

        if (product != null) {

            product.setName(updatedProduct.getName());

            product.setPrice(updatedProduct.getPrice());

            product.setQuantity(updatedProduct.getQuantity());

            product.setImageUrl(updatedProduct.getImageUrl());

            return productRepository.save(product);
        }

        return null;
    }

    // GET ALL PRODUCTS API
    @GetMapping
    public List<Product> getAllProducts() {

        return productRepository.findAll();
    }
}