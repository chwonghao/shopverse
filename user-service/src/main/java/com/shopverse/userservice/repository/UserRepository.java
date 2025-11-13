package com.shopverse.userservice.repository;

import com.shopverse.userservice.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Tìm người dùng theo email
    Optional<User> findByEmail(String email);

    // Tìm người dùng có tên chứa từ khóa (không phân biệt hoa thường)
    List<User> findByFullNameContainingIgnoreCase(String fullName);

    // Kiểm tra email đã tồn tại (dùng cho validate khi tạo hoặc cập nhật)
    boolean existsByEmail(String email);
}
