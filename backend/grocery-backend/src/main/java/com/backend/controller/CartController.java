package com.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.backend.entity.Cart;
import com.backend.repository.CartRepository;

@CrossOrigin(origins = "*")

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    // ADD TO CART API
    @PostMapping("/add")
    public Cart addToCart(@RequestBody Cart cart) {

        return cartRepository.save(cart);
    }

    // GET CART ITEMS API
    @GetMapping("/{email}")
    public List<Cart> getCartItems(@PathVariable String email) {

        return cartRepository.findByUserEmail(email);
    }

    // DELETE CART ITEM API
    @DeleteMapping("/{id}")
    public String deleteCartItem(@PathVariable Long id) {

        cartRepository.deleteById(id);

        return "Cart item removed";
    }
    
 // UPDATE CART QUANTITY API
    @PutMapping("/update/{id}/{quantity}")
    public String updateQuantity(@PathVariable Long id,
                                 @PathVariable int quantity) {

        cartRepository.updateQuantity(id, quantity);

        return "Quantity Updated";
    }
    
    @DeleteMapping("/clear/{email}")
    public String clearCart(@PathVariable String email) {

        cartRepository.clearCartByEmail(email);

        return "Cart cleared";
    }
}