package com.ecomweb.service.impl;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.ecomweb.dto.UserRequestDTO;
import com.ecomweb.dto.UserResponseDTO;
import com.ecomweb.entity.User;
import com.ecomweb.exception.ResourceNotFoundException;
import com.ecomweb.repository.UserRepository;
import com.ecomweb.service.UserService;

@Service
public class UserServiceImpl implements UserService {
	
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	
	public UserServiceImpl(UserRepository userRepository,
			               PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}
	
	@Override
	public User getUserByEmail(String email) {
	    return userRepository.findByEmail(email)
	            .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
	}

	@Override
	public UserResponseDTO registerUser(UserRequestDTO dto) {
		if(userRepository.findByEmail(dto.getEmail()).isPresent()) {
			throw new RuntimeException("Email already registered");
		}
		
		User user = new User();
		user.setName(dto.getName());
		user.setEmail(dto.getEmail());
		user.setPassword(passwordEncoder.encode(dto.getPassword()));
		user.setRole("USER"); // Regular user role
		
		User savedUser = userRepository.save(user);
		return convertToDTO(savedUser);
	}

	@Override
	public UserResponseDTO registerAdmin(UserRequestDTO dto) {
		if(userRepository.findByEmail(dto.getEmail()).isPresent()) {
			throw new RuntimeException("Email already registered");
		}
		
		User user = new User();
		user.setName(dto.getName());
		user.setEmail(dto.getEmail());
		user.setPassword(passwordEncoder.encode(dto.getPassword()));
		user.setRole("ADMIN"); // Admin role
		
		User savedUser = userRepository.save(user);
		return convertToDTO(savedUser);
	}

	@Override
	public UserResponseDTO getCurrentUser() {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
		
		if (authentication == null || !authentication.isAuthenticated()) {
			throw new RuntimeException("User not authenticated");
		}
		
		// The principal is the User object we set in JWT filter
		User user = (User) authentication.getPrincipal();
		return convertToDTO(user);
	}

	// Helper method
	private UserResponseDTO convertToDTO(User user) {
		UserResponseDTO response = new UserResponseDTO();
		response.setId(user.getId());
		response.setName(user.getName());
		response.setEmail(user.getEmail());
		response.setRole(user.getRole());
		return response;
	}
}
