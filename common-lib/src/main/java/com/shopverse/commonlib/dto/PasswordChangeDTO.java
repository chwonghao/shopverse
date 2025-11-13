package com.shopverse.commonlib.dto;

public class PasswordChangeDTO {
    private String newPassword;

    public PasswordChangeDTO() {}

    public PasswordChangeDTO(String newPassword) {
        this.newPassword = newPassword;
    }

    public String getNewPassword() { return newPassword; }
    public void setNewPassword(String newPassword) { this.newPassword = newPassword; }
}
