package com.shopverse.userservice.mapper;

import com.shopverse.commonlib.dto.*;
import com.shopverse.userservice.entity.User;

public class UserMapper {

    // Tạo entity từ DTO khi đăng ký
    public static User toEntity(UserDTO dto) {
        User user = new User();
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setFullName(dto.getFullName());
        user.setRole(dto.getRole());
        user.setAvatar(dto.getAvatar());
        user.setActive(true); // mặc định là active khi đăng ký
        return user;
    }

    // Tạo DTO trả về cho client
    public static UserResponseDTO toResponseDTO(User user) {
        return new UserResponseDTO(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole(),
            user.getAvatar(),
            user.isActive()
        );
    }

    // Cập nhật thông tin cá nhân
    public static void updateProfile(User user, UserProfileUpdateDTO dto) {
        user.setFullName(dto.getFullName());
        user.setEmail(dto.getEmail());
        user.setAvatar(dto.getAvatar());
    }

    // Cập nhật vai trò
    public static void updateRole(User user, UserRoleUpdateDTO dto) {
        user.setRole(dto.getRole());
    }

    // Cập nhật mật khẩu
    public static void updatePassword(User user, PasswordChangeDTO dto) {
        user.setPassword(dto.getNewPassword()); // nên mã hóa ở service
    }
}
