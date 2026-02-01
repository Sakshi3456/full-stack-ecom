package com.ecomweb.service;

import com.ecomweb.dto.AddToCartDTO;
import com.ecomweb.dto.CartResponseDTO;
import com.ecomweb.dto.UpdateCartItemDTO;

public interface CartService {
    
    // Add product to cart
    CartResponseDTO addToCart(AddToCartDTO dto);
    
    // Get current user's cart
    CartResponseDTO getMyCart();
    
    // Update cart item quantity
    CartResponseDTO updateCartItem(Long cartItemId, UpdateCartItemDTO dto);
    
    // Remove item from cart
    CartResponseDTO removeFromCart(Long cartItemId);
    
    // Clear entire cart
    void clearCart();
    
    // Get cart item count
    Integer getCartItemCount();
}
