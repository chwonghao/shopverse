package com.shopverse.commonlib.model;

public class UserInfoDTO {
    private Long id;
    private String fullName;
    private String email;
    private String password;
    private String role;
    private String avatar;
    private boolean active;

    public UserInfoDTO() {}

    public UserInfoDTO(Long id, String fullName, String email, String password, String role, String avatar, boolean active) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.password = password;
        this.role = role;
        this.avatar = avatar;
        this.active = active;
    }

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getPassword() { return password; }
    public String getRole() { return role; }
    public String getAvatar() { return avatar; }
    public boolean isActive() { return active; }
}
