package com.hitech.controller;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.hitech.dto.AuthResponseDTO;
import com.hitech.dto.GoogleAuthDTO;
import com.hitech.dto.LoginDTO;
import com.hitech.model.User;
import com.hitech.model.UserRole;
import com.hitech.repository.UserRepository;
import com.hitech.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${google.client-id:}")
    private String googleClientId;

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody LoginDTO loginDTO) {
        // Find user by email or mobile
        User user = userRepository.findByEmail(loginDTO.getEmail())
                .orElse(null);
        
        if (user == null) {
            // Try to find by mobile number
            user = userRepository.findByMobile(loginDTO.getEmail())
                    .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        }

        // Authenticate using the user's email (Spring Security uses email as username)
        try {
            authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), loginDTO.getPassword())
            );
        } catch (Exception e) {
            throw new RuntimeException("Invalid credentials");
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        AuthResponseDTO response = new AuthResponseDTO();
        response.setToken(token);
        response.setUserId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(@RequestBody User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user = userRepository.save(user);

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        AuthResponseDTO response = new AuthResponseDTO();
        response.setToken(token);
        response.setUserId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/google")
    public ResponseEntity<AuthResponseDTO> googleAuth(@RequestBody GoogleAuthDTO googleAuthDTO) {
        try {
            // Verify Google ID token
            GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(new NetHttpTransport(), new GsonFactory())
                    .setAudience(Collections.singletonList(googleClientId))
                    .build();

            GoogleIdToken idToken = verifier.verify(googleAuthDTO.getIdToken());
            if (idToken == null) {
                throw new RuntimeException("Invalid Google token");
            }

            GoogleIdToken.Payload payload = idToken.getPayload();
            String googleId = payload.getSubject();
            String email = payload.getEmail();
            String name = (String) payload.get("name");
            String picture = (String) payload.get("picture");

            // Check if user exists by Google ID
            User user = userRepository.findByGoogleId(googleId)
                    .orElse(null);

            // If not found by Google ID, check by email
            if (user == null) {
                user = userRepository.findByEmail(email).orElse(null);
                
                // If user exists but doesn't have Google ID, link it
                if (user != null && user.getGoogleId() == null) {
                    user.setGoogleId(googleId);
                    user = userRepository.save(user);
                }
            }

            // Create new user if doesn't exist
            if (user == null) {
                user = new User();
                user.setEmail(email);
                user.setName(name != null ? name : email);
                user.setGoogleId(googleId);
                user.setRole(UserRole.CLIENT); // Default role for Google sign-in
                // Use email as mobile placeholder for Google users (unique constraint requirement)
                // Users can update their mobile number later
                user.setMobile("GOOGLE_" + googleId); // Unique placeholder for Google users
                // Set a placeholder password for OAuth users (database requires non-null)
                // This password will never be used since Google users authenticate via OAuth
                user.setPassword(passwordEncoder.encode("OAUTH_USER_NO_PASSWORD_" + googleId));
                user = userRepository.save(user);
            }

            // Generate JWT token
            UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
            String token = jwtUtil.generateToken(userDetails);

            AuthResponseDTO response = new AuthResponseDTO();
            response.setToken(token);
            response.setUserId(user.getId());
            response.setName(user.getName());
            response.setEmail(user.getEmail());
            response.setRole(user.getRole());

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            throw new RuntimeException("Google authentication failed: " + e.getMessage());
        }
    }
}

