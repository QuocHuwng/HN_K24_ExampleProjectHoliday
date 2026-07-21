package org.anime.repository;

import org.anime.entity.ReadingHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReadingHistoryRepository
        extends JpaRepository<ReadingHistory, Long> {

    Optional<ReadingHistory> findByUser_IdAndStory_Id(Long userId, Long storyId);

    List<ReadingHistory> findByUser_IdOrderByReadAtDesc(Long userId);

}