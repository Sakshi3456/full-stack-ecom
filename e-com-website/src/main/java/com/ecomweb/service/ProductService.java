package com.ecomweb.service;

import com.ecomweb.dto.ProductRequestDTO;
import com.ecomweb.dto.ProductResponseDTO;
import com.ecomweb.dto.ProductUpdateDTO;

import java.util.List;

public interface ProductService {
    
    // Create product (Admin only)
    ProductResponseDTO createProduct(ProductRequestDTO dto);
    
    // Update product (Admin only)
    ProductResponseDTO updateProduct(Long id, ProductUpdateDTO dto);
    
    // Delete product (Admin only)
    void deleteProduct(Long id);
    
    // Get product by ID (Public)
    ProductResponseDTO getProductById(Long id);
    
    // Get all products (Public)
    List<ProductResponseDTO> getAllProducts();
    
    // Get active products only (Public)
    List<ProductResponseDTO> getActiveProducts();
    
    // Search products (Public)
    List<ProductResponseDTO> searchProducts(String keyword);
    
    // Get products by category (Public)
    List<ProductResponseDTO> getProductsByCategory(String category);
    
    // Get products by brand (Public)
    List<ProductResponseDTO> getProductsByBrand(String brand);
    
    // Get in-stock products (Public)
    List<ProductResponseDTO> getInStockProducts();
    
    // Update stock quantity (Admin only)
    ProductResponseDTO updateStock(Long id, Integer quantity);
    
    // Toggle product active status (Admin only)
    ProductResponseDTO toggleProductStatus(Long id);
}
