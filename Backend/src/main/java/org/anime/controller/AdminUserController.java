package org.anime.controller;

import org.anime.repository.UserRepository;
import org.anime.service.impl.AdminUserServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/users")
public class AdminUserController {

    @Autowired
    private AdminUserServiceImpl adminUserService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> changeUserStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        adminUserService.toggleUserStatus(id, status);

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Cập nhật trạng thái người dùng thành công sang: " + status
                )
        );
    }
}