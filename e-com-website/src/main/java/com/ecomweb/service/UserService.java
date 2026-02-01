package com.ecomweb.service;

import com.ecomweb.dto.UserRequestDTO;
import com.ecomweb.dto.UserResponseDTO;
import com.ecomweb.entity.User;

public interface UserService {
	
	UserResponseDTO registerUser(UserRequestDTO dto);
	UserResponseDTO registerAdmin(UserRequestDTO dto);
	User getUserByEmail(String email);
	UserResponseDTO getCurrentUser();
}
