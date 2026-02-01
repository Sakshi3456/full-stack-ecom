package com.ecomweb.dto;

import com.ecomweb.entity.OrderStatus;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateOrderStatusDTO {
    
    @NotNull(message = "Order status is required")
    private OrderStatus status;
}