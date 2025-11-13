package com.shopverse.authservice.controller;

import com.shopverse.authservice.service.AuthService;
import com.shopverse.commonlib.dto.UserDTO;
import com.shopverse.commonlib.dto.UserResponseDTO;
import com.shopverse.commonlib.dto.LoginResponse;
import com.shopverse.commonlib.mapper.UserMapper;
import com.shopverse.commonlib.model.UserInfoDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        try {
            String email = credentials.get("email");
            String password = credentials.get("password");

            String token = authService.login(email, password);
            UserInfoDTO userInfo = authService.getUserInfoByEmail(email); // DTO thay vì entity
            UserResponseDTO userDTO = UserMapper.toResponseDTO(userInfo);

            return ResponseEntity.ok(new LoginResponse(token, "Bearer", userDTO));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserDTO userDTO) {
        try {
            authService.register(userDTO);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("message", "User registered successfully"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Chưa đăng nhập"));
        }

        UserInfoDTO userInfo = authService.getUserInfoByEmail(userDetails.getUsername());
        UserResponseDTO userDTO = UserMapper.toResponseDTO(userInfo);

        return ResponseEntity.ok(userDTO);
    }
}
