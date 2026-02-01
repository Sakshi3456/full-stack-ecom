package com.ecomweb.repository;

import com.ecomweb.entity.Order;
import com.ecomweb.entity.OrderStatus;
import com.ecomweb.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    // Find orders by user
    List<Order> findByUserOrderByOrderDateDesc(User user);
    
    // Find orders by user ID
    List<Order> findByUserIdOrderByOrderDateDesc(Long userId);
    
    // Find orders by status
    List<Order> findByStatus(OrderStatus status);
    
    // Find orders by user and status
    List<Order> findByUserAndStatus(User user, OrderStatus status);
    
    // Find recent orders (last 30 days)
    @Query("SELECT o FROM Order o WHERE o.orderDate >= :fromDate ORDER BY o.orderDate DESC")
    List<Order> findRecentOrders(LocalDateTime fromDate);
    
    // Count orders by status
    Long countByStatus(OrderStatus status);
    
    // Get all orders ordered by date (for admin)
    List<Order> findAllByOrderByOrderDateDesc();
}