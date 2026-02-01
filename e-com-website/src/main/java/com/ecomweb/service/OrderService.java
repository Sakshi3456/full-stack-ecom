package com.ecomweb.service;

import com.ecomweb.dto.CreateOrderDTO;
import com.ecomweb.dto.OrderResponseDTO;
import com.ecomweb.dto.UpdateOrderStatusDTO;
import com.ecomweb.entity.OrderStatus;

import java.util.List;

public interface OrderService {
    
    // Create order from cart (User)
    OrderResponseDTO createOrder(CreateOrderDTO dto);
    
    // Get my orders (User)
    List<OrderResponseDTO> getMyOrders();
    
    // Get order by ID (User - own orders only)
    OrderResponseDTO getOrderById(Long orderId);
    
    // Cancel order (User - only if PENDING)
    OrderResponseDTO cancelOrder(Long orderId);
    
    // ============= ADMIN ENDPOINTS =============
    
    // Get all orders (Admin)
    List<OrderResponseDTO> getAllOrders();
    
    // Get orders by status (Admin)
    List<OrderResponseDTO> getOrdersByStatus(OrderStatus status);
    
    // Update order status (Admin)
    OrderResponseDTO updateOrderStatus(Long orderId, UpdateOrderStatusDTO dto);
    
    // Get order statistics (Admin)
    java.util.Map<String, Object> getOrderStatistics();
}
