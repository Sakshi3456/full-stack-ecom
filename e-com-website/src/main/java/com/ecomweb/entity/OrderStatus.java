package com.ecomweb.entity;

public enum OrderStatus {
    PENDING,        // Order placed, awaiting confirmation
    CONFIRMED,      // Order confirmed
    PROCESSING,     // Being prepared
    SHIPPED,        // On the way
    DELIVERED,      // Delivered to customer
    CANCELLED       // Order cancelled
}
