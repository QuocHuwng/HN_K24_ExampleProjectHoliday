package org.anime.dto.response;

import lombok.Data;

@Data
public class JwtResponse {

    private String token;
    private String type = "Bearer";
    private String refreshToken;
    private Long id;
    private String username;
    private String email;
    private String fullName;
    private String role;
    private String avatar;

    public JwtResponse(
            String token,
            String type,
            String refreshToken,
            Long id,
            String username,
            String email,
            String fullName,
            String role,
            String avatar
    ) {
        this.token = token;
        this.type = type;
        this.refreshToken = refreshToken;
        this.id = id;
        this.username = username;
        this.email = email;
        this.fullName = fullName;
        this.role = role;
        this.avatar=avatar;
    }
}