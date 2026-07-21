package org.anime.controller;

import org.anime.entity.User;
import org.anime.service.CloudinaryService;
import org.anime.service.UserStoryService;
import org.anime.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.anime.dto.request.ChangePasswordRequest;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserStoryService userStoryService;

    // === Thêm mới ===
    @Autowired
    private CloudinaryService cloudinaryService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    // Hàm phụ trợ để lấy nhanh username từ Security Context (Token JWT)
    private String getCurrentUsername() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    // 1. API Đăng bình luận
    @PostMapping("/stories/{storyId}/comment")
    public ResponseEntity<?> addComment(@PathVariable Long storyId, @RequestBody Map<String, String> body) {
        String content = body.get("content");
        var comment = userStoryService.addComment(storyId, getCurrentUsername(), content);
        return ResponseEntity.ok(comment);
    }

    // 2. API Thêm/Xóa yêu thích (Toggle)
    @PostMapping("/stories/{storyId}/favorite")
    public ResponseEntity<?> toggleFavorite(@PathVariable Long storyId) {
        String message = userStoryService.toggleFavorite(storyId, getCurrentUsername());
        return ResponseEntity.ok(Map.of("message", message));
    }

    // 3. API Xem danh sách truyện đã lưu của cá nhân
    @GetMapping("/favorites")
    public ResponseEntity<?> getMyFavorites() {
        var list = userStoryService.getUserFavorites(getCurrentUsername());
        return ResponseEntity.ok(list);
    }

    // 4. API Lấy danh sách lịch sử đọc của User
    @GetMapping("/history")
    public ResponseEntity<?> getMyReadingHistory() {

        var list = userStoryService.getUserHistory(getCurrentUsername());

        return ResponseEntity.ok(
                list.stream().map(h -> Map.of(
                        "id", h.getId(),
                        "storyId", h.getStory().getId(),
                        "storyTitle", h.getStory().getTitle(),
                        "coverImage", h.getStory().getCoverImage(),
                        "chapterId", h.getChapter().getId(),
                        "chapterTitle", h.getChapter().getTitle(),
                        "chapterNumber", h.getChapter().getChapterNumber(),
                        "readAt", h.getReadAt()
                )).toList()
        );
    }

    // ==================== API BÌNH LUẬN MỚI ====================

    @GetMapping("/stories/{storyId}/comments")
    public ResponseEntity<?> getComments(@PathVariable Long storyId) {
        return ResponseEntity.ok(userStoryService.getCommentsByStory(storyId));
    }

    @DeleteMapping("/comments/{commentId}")
    public ResponseEntity<?> deleteComment(@PathVariable Long commentId) {
        userStoryService.deleteComment(commentId, getCurrentUsername());
        return ResponseEntity.ok().build();
    }

    @GetMapping("/stories/{storyId}/favorite")
    public ResponseEntity<?> isFavorite(@PathVariable Long storyId) {

        boolean favorite =
                userStoryService.isFavorite(
                        storyId,
                        getCurrentUsername());

        return ResponseEntity.ok(
                Map.of("favorite", favorite)
        );
    }

    @GetMapping("/stories/{storyId}/history")
    public ResponseEntity<?> getStoryHistory(@PathVariable Long storyId) {

        var history =
                userStoryService.getHistoryByStory(
                        getCurrentUsername(),
                        storyId
                );

        if (history == null) {
            return ResponseEntity.ok(null);
        }

        return ResponseEntity.ok(
                Map.of(
                        "chapterId", history.getChapter().getId(),
                        "chapterTitle", history.getChapter().getTitle(),
                        "chapterNumber", history.getChapter().getChapterNumber()
                )
        );
    }

    // ==================== API REPLY COMMENT ====================
    @PostMapping("/comments/{commentId}/reply")
    public ResponseEntity<?> replyComment(
            @PathVariable Long commentId,
            @RequestBody Map<String,String> body
    ){

        String content = body.get("content");

        var reply = userStoryService.replyComment(
                commentId,
                getCurrentUsername(),
                content
        );

        return ResponseEntity.ok(reply);
    }

    // ==================== API UPLOAD AVATAR ====================
    @PostMapping("/avatar")
    public ResponseEntity<?> uploadAvatar(@RequestParam("file") MultipartFile file) throws IOException {

        String username = getCurrentUsername();

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy user"));

        String avatarUrl = cloudinaryService.uploadImage(file);

        user.setAvatar(avatarUrl);
        userRepository.save(user);

        return ResponseEntity.ok(Map.of(
                "avatar", avatarUrl,
                "message", "Upload avatar thành công"
        ));
    }

    // ==================== API UPDATE FULL NAME ====================
    @PutMapping("/profile/full-name")
    public ResponseEntity<?> updateFullName(
            @RequestBody Map<String, String> body
    ) {

        String username = getCurrentUsername();

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy user"));

        String fullName = body.get("fullName");

        if (fullName == null || fullName.trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of(
                            "message", "Họ tên không được để trống"
                    ));
        }

        user.setFullName(fullName);
        userRepository.save(user);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Cập nhật họ tên thành công",
                        "fullName", user.getFullName()
                )
        );
    }
    // ==================== ĐỔI MẬT KHẨU ====================

    @PutMapping("/profile/change-password")
    public ResponseEntity<?> changePassword(
            @RequestBody ChangePasswordRequest request
    ){

        String username = getCurrentUsername();


        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("Không tìm thấy user")
                );


        // kiểm tra mật khẩu cũ
        if(!passwordEncoder.matches(
                request.getOldPassword(),
                user.getPassword()
        )){
            return ResponseEntity.badRequest()
                    .body(Map.of(
                            "message",
                            "Mật khẩu cũ không chính xác!"
                    ));
        }



        // kiểm tra mật khẩu mới
        if(request.getNewPassword() == null ||
                request.getNewPassword().length() < 6){

            return ResponseEntity.badRequest()
                    .body(Map.of(
                            "message",
                            "Mật khẩu mới phải từ 6 ký tự!"
                    ));
        }



        // xác nhận mật khẩu
        if(!request.getNewPassword()
                .equals(request.getConfirmPassword())){


            return ResponseEntity.badRequest()
                    .body(Map.of(
                            "message",
                            "Xác nhận mật khẩu không trùng khớp!"
                    ));
        }



        // mã hóa mật khẩu mới
        user.setPassword(
                passwordEncoder.encode(
                        request.getNewPassword()
                )
        );


        userRepository.save(user);


        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Đổi mật khẩu thành công!"
                )
        );
    }
}