package com.shopverse.userservice.service;

import com.shopverse.userservice.entity.User;
import com.shopverse.userservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User createUser(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email đã tồn tại");
        }
        return userRepository.save(user);
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public boolean deleteUser(Long id) {
        if (!userRepository.existsById(id)) return false;
        userRepository.deleteById(id);
        return true;
    }

    public User updateUser(Long id, User updatedUser) {
        return userRepository.findById(id)
            .map(user -> {
                user.setFullName(updatedUser.getFullName());
                user.setEmail(updatedUser.getEmail());
                user.setAvatar(updatedUser.getAvatar());
                user.setRole(updatedUser.getRole());
                user.setPassword(updatedUser.getPassword());
                user.setActive(updatedUser.isActive());
                return userRepository.save(user);
            })
            .orElseThrow(() -> new IllegalArgumentException("User không tồn tại"));
    }

    public User updateUserProfile(Long id, User updatedData) {
        return userRepository.findById(id)
            .map(user -> {
                user.setFullName(updatedData.getFullName());
                user.setEmail(updatedData.getEmail());
                user.setAvatar(updatedData.getAvatar());
                return userRepository.save(user);
            })
            .orElseThrow(() -> new IllegalArgumentException("User không tồn tại"));
    }

    public User updateUserRole(Long id, String newRole) {
        return userRepository.findById(id)
            .map(user -> {
                user.setRole(newRole);
                return userRepository.save(user);
            })
            .orElseThrow(() -> new IllegalArgumentException("User không tồn tại"));
    }

    public boolean changePassword(Long id, String newPassword) {
        return userRepository.findById(id)
            .map(user -> {
                user.setPassword(newPassword);
                userRepository.save(user);
                return true;
            })
            .orElse(false);
    }

    public List<User> searchUsersByName(String name) {
        return userRepository.findByFullNameContainingIgnoreCase(name);
    }

    public User updateAccountStatus(Long id, boolean active) {
        return userRepository.findById(id)
            .map(user -> {
                user.setActive(active);
                return userRepository.save(user);
            })
            .orElseThrow(() -> new IllegalArgumentException("User không tồn tại"));
    }
}
