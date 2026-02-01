package com.ecomweb.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.ecomweb.dto.LoginRequestDTO;
import com.ecomweb.dto.LoginResponseDTO;
import com.ecomweb.dto.UserRequestDTO;
import com.ecomweb.dto.UserResponseDTO;
import com.ecomweb.entity.User;
import com.ecomweb.security.jwt.JwtUtil;
import com.ecomweb.service.UserService;

@RestController
@RequestMapping("/api")
public class UserController {

	private final UserService userService;
	private final PasswordEncoder passwordEncoder;
	private final JwtUtil jwtUtil;

	public UserController(UserService userService,
			              PasswordEncoder passwordEncoder,
			              JwtUtil jwtUtil) {
		this.userService = userService;
		this.passwordEncoder = passwordEncoder;
		this.jwtUtil = jwtUtil;
	}

	// REGISTER USER
	@PostMapping("/register")
	public ResponseEntity<UserResponseDTO> register(@RequestBody UserRequestDTO dto){
		UserResponseDTO response = userService.registerUser(dto);
		return new ResponseEntity<>(response, HttpStatus.CREATED);
	}

	// REGISTER ADMIN (Protected - only existing admins can create new admins)
	@PostMapping("/register-admin")
	// @PreAuthorize("hasRole('ADMIN')") // Uncomment after creating first admin
	public ResponseEntity<UserResponseDTO> registerAdmin(@RequestBody UserRequestDTO dto){
		UserResponseDTO response = userService.registerAdmin(dto);
		return new ResponseEntity<>(response, HttpStatus.CREATED);
	}

	// ✅ SINGLE LOGIN FOR BOTH USER & ADMIN
	@PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody LoginRequestDTO dto) {
        User user = userService.getUserByEmail(dto.getEmail());
        
        boolean isPasswordCorrect = passwordEncoder.matches(dto.getPassword(), user.getPassword());

        if (!isPasswordCorrect) {
            throw new RuntimeException("Invalid email or password");
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail());
        
        // ✅ Return token WITH role, name, and email
        LoginResponseDTO response = new LoginResponseDTO(
            token,
            user.getRole(),      // ✅ Role (USER or ADMIN)
            user.getName(),      // ✅ User's name
            user.getEmail()      // ✅ User's email
        );
        
        return ResponseEntity.ok(response);
    }

	// TEST SECURE ENDPOINT
	@GetMapping("/users/test")
	public String testSecureApi() {
	    return "SECURE API WORKING";
	}

	// ADMIN ONLY TEST
	@GetMapping("/users/admin-test")
	@PreAuthorize("hasRole('ADMIN')")
	public String adminOnlyApi() {
	    return "ADMIN ACCESS GRANTED";
	}

	// GET CURRENT USER INFO
	@GetMapping("/users/me")
	public ResponseEntity<UserResponseDTO> getCurrentUser() {
		UserResponseDTO user = userService.getCurrentUser();
		return ResponseEntity.ok(user);
	}
}
