package com.shopverse.userservice.mapper;

import com.shopverse.commonlib.model.UserInfoDTO;
import com.shopverse.userservice.entity.User;

public class UserInfoMapper {
    public static UserInfoDTO fromEntity(User user) {
        return new UserInfoDTO(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getPassword(),
            user.getRole(),
            user.getAvatar(),
            user.isActive()
        );
    }
}
