package com.ecomweb.service.impl;

import org.springframework.stereotype.Service;
import com.ecomweb.dto.UserResponseDTO;
import com.ecomweb.entity.User;
import com.ecomweb.exception.ResourceNotFoundException;
import com.ecomweb.repository.UserRepository;
import com.ecomweb.service.AdminService;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;

    public AdminServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public List<UserResponseDTO> getAllUsers() {
        List<User> users = userRepository.findAll();
        
        return users.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public UserResponseDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        return convertToDTO(user);
    }

    @Override
    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        // Prevent admin from deleting themselves (optional safety check)
        if (user.getRole().equals("ADMIN")) {
            throw new RuntimeException("Cannot delete admin users");
        }
        
        userRepository.deleteById(id);
    }

    @Override
    public UserResponseDTO updateUserRole(Long id, String newRole) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        // Validate role
        if (!newRole.equals("USER") && !newRole.equals("ADMIN")) {
            throw new RuntimeException("Invalid role. Must be USER or ADMIN");
        }
        
        user.setRole(newRole);
        User updatedUser = userRepository.save(user);
        
        return convertToDTO(updatedUser);
    }

    @Override
    public String toggleUserStatus(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        // Toggle active status (you'll need to add isActive field to User entity)
        // For now, we'll just return a message
        // user.setActive(!user.isActive());
        // userRepository.save(user);
        
        return "User status toggled successfully (implement isActive field in User entity)";
    }

    @Override
    public List<UserResponseDTO> searchUsers(String query) {
        List<User> users = userRepository.findAll();
        
        return users.stream()
                .filter(user -> 
                    user.getName().toLowerCase().contains(query.toLowerCase()) ||
                    user.getEmail().toLowerCase().contains(query.toLowerCase())
                )
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public Map<String, Object> getDashboardStatistics() {
        List<User> allUsers = userRepository.findAll();
        
        long totalUsers = allUsers.size();
        long adminCount = allUsers.stream()
                .filter(user -> "ADMIN".equals(user.getRole()))
                .count();
        long userCount = allUsers.stream()
                .filter(user -> "USER".equals(user.getRole()))
                .count();
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", totalUsers);
        stats.put("adminCount", adminCount);
        stats.put("regularUserCount", userCount);
        stats.put("timestamp", new Date());
        
        // Add more stats as needed (orders, products, etc.)
        
        return stats;
    }

    // Helper method to convert User entity to DTO
    private UserResponseDTO convertToDTO(User user) {
        UserResponseDTO dto = new UserResponseDTO();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole());
        return dto;
    }
}
