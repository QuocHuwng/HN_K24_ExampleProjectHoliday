package org.anime.controller;

import org.anime.entity.Chapter;
import org.anime.entity.Story;
import org.anime.service.AdminStoryService;
import org.anime.service.UserStoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ClientStoryController {

    @Autowired
    private AdminStoryService adminStoryService;

    // === Thêm mới ===
    @Autowired
    private UserStoryService userStoryService;

    @GetMapping("/stories")
    public ResponseEntity<List<Story>> getStories() {
        return ResponseEntity.ok(adminStoryService.getAllStories());
    }

    @GetMapping("/stories/{id}")
    public ResponseEntity<Story> getStory(@PathVariable Long id) {
        return ResponseEntity.ok(adminStoryService.getStoryById(id));
    }

    @GetMapping("/stories/{id}/chapters")
    public ResponseEntity<List<Chapter>> getChapters(@PathVariable Long id) {
        return ResponseEntity.ok(adminStoryService.getChaptersByStoryId(id));
    }

    @GetMapping("/chapters/{id}")
    public ResponseEntity<Chapter> getChapter(@PathVariable Long id) {

        Chapter chapter = adminStoryService.getChapterById(id);

        // tăng lượt xem
        userStoryService.increaseView(chapter.getStory().getId());

        var auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth != null
                && auth.isAuthenticated()
                && !"anonymousUser".equals(auth.getPrincipal())) {

            userStoryService.saveOrUpdateHistory(auth.getName(), id);
        }

        return ResponseEntity.ok(chapter);
    }
}