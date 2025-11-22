package com.hitech.dto;

import lombok.Data;

@Data
public class LoginDTO {
    private String email; // Can be email or phone number
    private String password;
}

