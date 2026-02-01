package com.ecomweb.service;

import com.ecomweb.dto.UserResponseDTO;
import java.util.List;
import java.util.Map;

public interface AdminService {
    
    // User Management
    List<UserResponseDTO> getAllUsers();
    UserResponseDTO getUserById(Long id);
    void deleteUser(Long id);
    UserResponseDTO updateUserRole(Long id, String newRole);
    String toggleUserStatus(Long id);
    List<UserResponseDTO> searchUsers(String query);
    
    // Dashboard Statistics
    Map<String, Object> getDashboardStatistics();
}
