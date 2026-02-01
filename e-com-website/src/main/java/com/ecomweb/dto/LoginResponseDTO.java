package com.ecomweb.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponseDTO {
	
	private String token;
	private String role;  // ✅ Added role field
	private String name;  // ✅ Added name (optional but useful)
	private String email; // ✅ Added email (optional but useful)
	
	// Constructor with just token and role (for backwards compatibility)
	public LoginResponseDTO(String token, String role) {
		this.token = token;
		this.role = role;
	}
}