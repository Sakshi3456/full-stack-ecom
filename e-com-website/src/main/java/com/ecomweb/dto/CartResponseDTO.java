package com.ecomweb.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartResponseDTO {
    
    private Long id;
    private Long userId;
    private List<CartItemResponseDTO> items;
    private Integer totalItems;
    private BigDecimal totalPrice;
    private LocalDateTime updatedAt;
}
