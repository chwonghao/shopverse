package com.shopverse.commonlib.mapper;

import com.shopverse.commonlib.dto.UserDTO;
import com.shopverse.commonlib.dto.UserResponseDTO;
import com.shopverse.commonlib.model.UserInfoDTO;

public class UserMapper {

    public static UserResponseDTO toResponseDTO(UserInfoDTO user) {
        return new UserResponseDTO(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole(),
            user.getAvatar(),
            user.isActive()
        );
    }

    public static UserDTO toDTO(UserInfoDTO user) {
        return new UserDTO(
            user.getEmail(),
            user.getPassword(),
            user.getFullName(),
            user.getRole(),
            user.getAvatar()
        );
    }
}
