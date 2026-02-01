package com.ecomweb.controller;

import com.ecomweb.dto.AddToCartDTO;
import com.ecomweb.dto.CartResponseDTO;
import com.ecomweb.dto.UpdateCartItemDTO;
import com.ecomweb.service.CartService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // Get my cart
    @GetMapping
    public ResponseEntity<CartResponseDTO> getMyCart() {
        CartResponseDTO cart = cartService.getMyCart();
        return ResponseEntity.ok(cart);
    }

    // Add product to cart
    @PostMapping("/add")
    public ResponseEntity<CartResponseDTO> addToCart(
            @Valid @RequestBody AddToCartDTO dto) {
        CartResponseDTO cart = cartService.addToCart(dto);
        return new ResponseEntity<>(cart, HttpStatus.CREATED);
    }

    // Update cart item quantity
    @PutMapping("/items/{cartItemId}")
    public ResponseEntity<CartResponseDTO> updateCartItem(
            @PathVariable Long cartItemId,
            @Valid @RequestBody UpdateCartItemDTO dto) {
        CartResponseDTO cart = cartService.updateCartItem(cartItemId, dto);
        return ResponseEntity.ok(cart);
    }

    // Remove item from cart
    @DeleteMapping("/items/{cartItemId}")
    public ResponseEntity<CartResponseDTO> removeFromCart(
            @PathVariable Long cartItemId) {
        CartResponseDTO cart = cartService.removeFromCart(cartItemId);
        return ResponseEntity.ok(cart);
    }

    // Clear entire cart
    @DeleteMapping("/clear")
    public ResponseEntity<Map<String, String>> clearCart() {
        cartService.clearCart();
        return ResponseEntity.ok(Map.of("message", "Cart cleared successfully"));
    }

    // Get cart item count (useful for navbar badge)
    @GetMapping("/count")
    public ResponseEntity<Map<String, Integer>> getCartItemCount() {
        Integer count = cartService.getCartItemCount();
        return ResponseEntity.ok(Map.of("count", count));
    }
}
