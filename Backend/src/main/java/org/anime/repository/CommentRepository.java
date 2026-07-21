package org.anime.repository;

import org.anime.entity.Comment;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {

    List<Comment> findByStoryIdAndParentIsNullOrderByCreatedAtDesc(Long storyId);

    List<Comment> findAll(Sort sort);
}