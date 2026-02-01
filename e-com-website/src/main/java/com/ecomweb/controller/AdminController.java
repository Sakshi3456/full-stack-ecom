package com.ecomweb.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.ecomweb.dto.UserResponseDTO;
import com.ecomweb.service.AdminService;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')") // All endpoints require ADMIN role
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // ==================== USER MANAGEMENT ====================
    
    // Get all users
    @GetMapping("/users")
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
        List<UserResponseDTO> users = adminService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    // Get user by ID
    @GetMapping("/users/{id}")
    public ResponseEntity<UserResponseDTO> getUserById(@PathVariable Long id) {
        UserResponseDTO user = adminService.getUserById(id);
        return ResponseEntity.ok(user);
    }

    // Delete user
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Map<String, String>> deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return ResponseEntity.ok(Map.of("message", "User deleted successfully"));
    }

    // Update user role (promote to admin or demote to user)
    @PutMapping("/users/{id}/role")
    public ResponseEntity<UserResponseDTO> updateUserRole(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        
        String newRole = request.get("role");
        UserResponseDTO updatedUser = adminService.updateUserRole(id, newRole);
        return ResponseEntity.ok(updatedUser);
    }

    // Ban/Unban user (optional - adds isActive field)
    @PutMapping("/users/{id}/status")
    public ResponseEntity<Map<String, String>> toggleUserStatus(@PathVariable Long id) {
        String status = adminService.toggleUserStatus(id);
        return ResponseEntity.ok(Map.of("message", status));
    }

    // ==================== DASHBOARD STATISTICS ====================
    
    @GetMapping("/dashboard/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = adminService.getDashboardStatistics();
        return ResponseEntity.ok(stats);
    }

    // Search users by email or name
    @GetMapping("/users/search")
    public ResponseEntity<List<UserResponseDTO>> searchUsers(
            @RequestParam String query) {
        List<UserResponseDTO> users = adminService.searchUsers(query);
        return ResponseEntity.ok(users);
    }
}
