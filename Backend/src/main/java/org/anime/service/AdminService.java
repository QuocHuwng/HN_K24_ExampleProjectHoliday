package org.anime.service;

import org.anime.dto.DashboardStatsDTO;
import org.anime.entity.Comment;

import java.util.List;

public interface AdminService {
    void deleteCommentByAdmin(Long commentId); // Admin xóa bình luận vi phạm
    DashboardStatsDTO getDashboardStats(); // Thêm dòng này vào nha ông
    List<Comment> getAllComments();
}