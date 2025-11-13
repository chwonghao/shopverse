package com.shopverse.commonlib.dto;

public class UserResponseDTO {
    private Long id;
    private String fullName;
    private String email;
    private String role;
    private String avatar;
    private boolean active;

    public UserResponseDTO() {}

    public UserResponseDTO(Long id, String fullName, String email, String role, String avatar, boolean active) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.avatar = avatar;
        this.active = active;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
