package com.shopverse.userservice.controller;

import com.shopverse.commonlib.model.UserInfoDTO;
import com.shopverse.userservice.mapper.UserInfoMapper;
import com.shopverse.commonlib.dto.PasswordChangeDTO;
import com.shopverse.commonlib.dto.UserDTO;
import com.shopverse.commonlib.dto.UserProfileUpdateDTO;
import com.shopverse.commonlib.dto.UserResponseDTO;
import com.shopverse.commonlib.dto.UserRoleUpdateDTO;
import com.shopverse.userservice.mapper.UserMapper;
import com.shopverse.userservice.entity.User;
import com.shopverse.userservice.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    // Lấy tất cả người dùng
    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getUsers() {
        List<User> users = userService.getAllUsers();
        List<UserResponseDTO> response = users.stream()
                .map(UserMapper::toResponseDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    // Tạo người dùng mới
    @PostMapping
    public ResponseEntity<UserResponseDTO> createUser(@RequestBody UserDTO dto) {
        try {
            User user = UserMapper.toEntity(dto);
            User saved = userService.createUser(user);
            return ResponseEntity.status(HttpStatus.CREATED).body(UserMapper.toResponseDTO(saved));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    // Lấy người dùng theo ID
    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDTO> getUserById(@PathVariable Long id) {
        Optional<User> user = userService.getUserById(id);
        return user.map(u -> ResponseEntity.ok(UserMapper.toResponseDTO(u)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // Lấy người dùng theo email
    @GetMapping("/email/{email}")
    public ResponseEntity<UserInfoDTO> getUserByEmail(@PathVariable String email) {
        Optional<User> user = userService.getUserByEmail(email);
        return user.map(u -> ResponseEntity.ok(UserInfoMapper.fromEntity(u)))
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // Dashboard dành cho admin
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin/dashboard")
    public ResponseEntity<String> adminDashboard() {
        return ResponseEntity.ok("Welcome to admin dashboard!");
    }

    // Cập nhật vai trò người dùng
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/role")
    public ResponseEntity<UserResponseDTO> updateUserRole(@PathVariable Long id, @RequestBody UserRoleUpdateDTO dto) {
        Optional<User> optionalUser = userService.getUserById(id);
        if (optionalUser.isEmpty())
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();

        User user = optionalUser.get();
        UserMapper.updateRole(user, dto);
        User updatedUser = userService.updateUser(id, user);
        return ResponseEntity.ok(UserMapper.toResponseDTO(updatedUser));
    }

    // Cập nhật thông tin cá nhân
    @PutMapping("/{id}")
    public ResponseEntity<UserResponseDTO> updateUserProfile(
            @PathVariable Long id,
            @RequestBody UserProfileUpdateDTO dto) {

        Optional<User> optionalUser = userService.getUserById(id);
        if (optionalUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        User user = optionalUser.get();

        // Cập nhật thông tin cá nhân
        user.setFullName(dto.getFullName());
        user.setEmail(dto.getEmail());
        user.setAvatar(dto.getAvatar());

        // Nếu có mật khẩu mới thì cập nhật
        if (dto.getNewPassword() != null && !dto.getNewPassword().isBlank()) {
            user.setPassword(dto.getNewPassword()); // nếu bạn dùng mã hóa, hãy gọi encoder ở đây
        }

        User updatedUser = userService.updateUser(id, user);
        return ResponseEntity.ok(UserMapper.toResponseDTO(updatedUser));
    }

    // Xóa người dùng
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        boolean deleted = userService.deleteUser(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    // Tìm kiếm người dùng theo tên
    @GetMapping("/search")
    public ResponseEntity<List<UserResponseDTO>> searchUsersByName(@RequestParam String name) {
        List<User> users = userService.searchUsersByName(name);
        List<UserResponseDTO> response = users.stream()
                .map(UserMapper::toResponseDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    // Đổi mật khẩu
    @PutMapping("/{id}/password")
    @PreAuthorize("#id == authentication.principal.id")
    public ResponseEntity<String> changePassword(@PathVariable Long id, @RequestBody PasswordChangeDTO dto) {
        boolean success = userService.changePassword(id, dto.getNewPassword());
        return success
                ? ResponseEntity.ok("Mật khẩu đã được cập nhật.")
                : ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Không thể cập nhật mật khẩu.");
    }

    // Khóa hoặc mở khóa tài khoản
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserResponseDTO> updateAccountStatus(@PathVariable Long id, @RequestParam boolean active) {
        Optional<User> optionalUser = userService.getUserById(id);
        if (optionalUser.isEmpty())
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();

        User user = optionalUser.get();
        user.setActive(active);
        User updatedUser = userService.updateUser(id, user);
        return ResponseEntity.ok(UserMapper.toResponseDTO(updatedUser));
    }
}
