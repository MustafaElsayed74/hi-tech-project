package com.hitech.security;

import com.hitech.model.User;
import com.hitech.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Collections;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // Try to find user by email first, then by mobile
        User user = userRepository.findByEmail(username)
                .orElse(null);
        
        if (user == null) {
            // Try to find by mobile number
            user = userRepository.findByMobile(username)
                    .orElseThrow(() -> new UsernameNotFoundException("User not found with email or phone: " + username));
        }

        // For OAuth users without password, use a placeholder
        String password = user.getPassword() != null ? user.getPassword() : "OAUTH_USER_NO_PASSWORD";

        return new org.springframework.security.core.userdetails.User(
                user.getEmail(), // Always use email as the username for Spring Security
                password,
                getAuthorities(user)
        );
    }

    private Collection<? extends GrantedAuthority> getAuthorities(User user) {
        return Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()));
    }
}

