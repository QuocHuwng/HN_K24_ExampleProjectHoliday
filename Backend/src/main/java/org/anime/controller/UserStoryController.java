package org.anime.controller;

import org.anime.entity.Genre;
import org.anime.entity.Story;
import org.anime.service.UserStoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/public")
public class UserStoryController {

    @Autowired
    private UserStoryService userStoryService;

    // 1. API lấy toàn bộ truyện ra trang chủ
    @GetMapping("/stories")
    public ResponseEntity<List<Story>> getAllStories() {
        List<Story> stories = userStoryService.getAllStoriesForUser();
        return ResponseEntity.ok(stories);
    }

    // 2. API lấy danh sách thể loại cho User chọn
    @GetMapping("/genres")
    public ResponseEntity<List<Genre>> getAllGenres() {
        List<Genre> genres = userStoryService.getAllGenresForUser();
        return ResponseEntity.ok(genres);
    }

    // 3. API Tìm kiếm truyện theo từ khóa
    @GetMapping("/stories/search")
    public ResponseEntity<List<Story>> searchStories(@RequestParam String keyword) {
        List<Story> results = userStoryService.searchStories(keyword);
        return ResponseEntity.ok(results);
    }

    // 4. API Xem chi tiết một bộ truyện
    @GetMapping("/stories/{id}")
    public ResponseEntity<Story> getStoryDetail(@PathVariable Long id) {
        Story story = userStoryService.getStoryDetailForUser(id);
        return ResponseEntity.ok(story);
    }

    // 5. API Đọc nội dung chi tiết của một chương truyện
    @GetMapping("/chapters/{chapterId}")
    public ResponseEntity<?> getChapterDetail(@PathVariable Long chapterId) {

        System.out.println("========== GET CHAPTER ==========");

        var chapter = userStoryService.getChapterDetailForUser(chapterId);

        // === TĂNG LƯỢT XEM TRUYỆN ===
        userStoryService.increaseView(chapter.getStory().getId());

        var auth = org.springframework.security.core.context.SecurityContextHolder
                .getContext()
                .getAuthentication();

        System.out.println("Authentication = " + auth);

        if (auth != null) {
            System.out.println("Username = " + auth.getName());
            System.out.println("Authenticated = " + auth.isAuthenticated());
            System.out.println("Principal = " + auth.getPrincipal());
        }

        if (auth != null
                && auth.isAuthenticated()
                && !"anonymousUser".equals(auth.getPrincipal())) {

            System.out.println(">>> ĐANG LƯU LỊCH SỬ <<<");

            userStoryService.saveOrUpdateHistory(auth.getName(), chapterId);

        } else {
            System.out.println(">>> KHÔNG LƯU LỊCH SỬ <<<");
        }

        return ResponseEntity.ok(chapter);
    }

}