package com.shopverse.commonlib.dto;

public class LoginResponse {
    private String accessToken;
    private String tokenType;
    private UserResponseDTO user;

    public LoginResponse(String accessToken, String tokenType, UserResponseDTO user) {
        this.accessToken = accessToken;
        this.tokenType = tokenType;
        this.user = user;
    }

    public String getAccessToken() { return accessToken; }
    public String getTokenType() { return tokenType; }
    public UserResponseDTO getUser() { return user; }
}
