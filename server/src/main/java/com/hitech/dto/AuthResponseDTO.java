package com.hitech.dto;

import com.hitech.model.UserRole;
import lombok.Data;

@Data
public class AuthResponseDTO {
    private String token;
    private Long userId;
    private String name;
    private String email;
    private UserRole role;
}

