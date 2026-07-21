package org.anime.service;

import org.anime.entity.User;
import java.util.List;

public interface AdminUserService {

    List<User> getAllUsers();

    void toggleUserStatus(Long userId, String status);
}