package com.ecomweb.service.impl;

import com.ecomweb.dto.*;
import com.ecomweb.entity.Cart;
import com.ecomweb.entity.CartItem;
import com.ecomweb.entity.Product;
import com.ecomweb.entity.User;
import com.ecomweb.exception.ResourceNotFoundException;
import com.ecomweb.repository.CartItemRepository;
import com.ecomweb.repository.CartRepository;
import com.ecomweb.repository.ProductRepository;
import com.ecomweb.service.CartService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;

    public CartServiceImpl(CartRepository cartRepository,
                          CartItemRepository cartItemRepository,
                          ProductRepository productRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
    }

    @Override
    public CartResponseDTO addToCart(AddToCartDTO dto) {
        User currentUser = getCurrentUser();

        // Get or create cart
        Cart cart = cartRepository.findByUser(currentUser)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(currentUser);
                    return cartRepository.save(newCart);
                });

        // Get product
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Product not found"));

        // Check product active
        if (!product.getIsActive()) {
            throw new RuntimeException("Product is not available");
        }

        // Check stock
        if (product.getStockQuantity() < dto.getQuantity()) {
            throw new RuntimeException("Insufficient stock");
        }

        // 🔴 THIS IS THE IMPORTANT PART
        CartItem existingItem =
                cartItemRepository.findByCartAndProduct(cart, product).orElse(null);

        if (existingItem != null) {
            // ✅ UPDATE quantity (NO duplicate insert)
            int newQuantity = existingItem.getQuantity() + dto.getQuantity();

            if (newQuantity > product.getStockQuantity()) {
                throw new RuntimeException("Stock limit exceeded");
            }

            existingItem.setQuantity(newQuantity);
            cartItemRepository.save(existingItem);

        } else {
            // ✅ INSERT only if product not already in cart
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setQuantity(dto.getQuantity());
            newItem.setPrice(product.getPrice());

            cartItemRepository.save(newItem);
        }

        // Reload cart to avoid stale state
        Cart updatedCart = cartRepository.findById(cart.getId())
                .orElseThrow();

        return convertToDTO(updatedCart);
    }


    @Override
    public CartResponseDTO getMyCart() {
        User currentUser = getCurrentUser();
        
        Cart cart = cartRepository.findByUserId(currentUser.getId())
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(currentUser);
                    return cartRepository.save(newCart);
                });

        return convertToDTO(cart);
    }

    @Override
    public CartResponseDTO updateCartItem(Long cartItemId, UpdateCartItemDTO dto) {
        User currentUser = getCurrentUser();
        
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Cart item not found with id: " + cartItemId));

        // Verify ownership
        if (!cartItem.getCart().getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Unauthorized access to cart item");
        }

        // Check stock
        Product product = cartItem.getProduct();
        if (dto.getQuantity() > product.getStockQuantity()) {
            throw new RuntimeException("Insufficient stock. Available: " + 
                    product.getStockQuantity());
        }

        cartItem.setQuantity(dto.getQuantity());
        cartItemRepository.save(cartItem);

        Cart cart = cartItem.getCart();
        return convertToDTO(cart);
    }

    @Override
    public CartResponseDTO removeFromCart(Long cartItemId) {
        User currentUser = getCurrentUser();
        
        CartItem cartItem = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Cart item not found with id: " + cartItemId));

        // Verify ownership
        if (!cartItem.getCart().getUser().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Unauthorized access to cart item");
        }

        Cart cart = cartItem.getCart();
        cartItemRepository.delete(cartItem);

        return convertToDTO(cart);
    }

    @Override
    public void clearCart() {
        User currentUser = getCurrentUser();
        
        Cart cart = cartRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Cart not found"));

        cartItemRepository.deleteByCartId(cart.getId());
    }

    @Override
    public Integer getCartItemCount() {
        try {
            User currentUser = getCurrentUser();
            
            Cart cart = cartRepository.findByUserId(currentUser.getId()).orElse(null);
            
            if (cart == null) {
                return 0;
            }
            
            return cart.getTotalItems();
        } catch (Exception e) {
            return 0;
        }
    }

    // Helper method to get current authenticated user
    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext()
                .getAuthentication();
        
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new RuntimeException("User not authenticated");
        }
        
        Object principal = authentication.getPrincipal();
        
        if (!(principal instanceof User)) {
            throw new RuntimeException("Invalid authentication principal");
        }
        
        return (User) principal;
    }

    // Helper method to convert Cart to DTO
    private CartResponseDTO convertToDTO(Cart cart) {
        CartResponseDTO dto = new CartResponseDTO();
        dto.setId(cart.getId());
        dto.setUserId(cart.getUser().getId());
        dto.setTotalItems(cart.getTotalItems());
        dto.setTotalPrice(cart.getTotalPrice());
        dto.setUpdatedAt(cart.getUpdatedAt());

        List<CartItemResponseDTO> itemDTOs = cart.getItems().stream()
                .map(this::convertItemToDTO)
                .collect(Collectors.toList());
        
        dto.setItems(itemDTOs);

        return dto;
    }

    // Helper method to convert CartItem to DTO
    private CartItemResponseDTO convertItemToDTO(CartItem item) {
        CartItemResponseDTO dto = new CartItemResponseDTO();
        dto.setId(item.getId());
        dto.setProductId(item.getProduct().getId());
        dto.setProductName(item.getProduct().getName());
        dto.setProductImageUrl(item.getProduct().getImageUrl());
        dto.setPrice(item.getPrice());
        dto.setQuantity(item.getQuantity());
        dto.setSubtotal(item.getSubtotal());
        dto.setAvailableStock(item.getProduct().getStockQuantity());
        return dto;
    }
}