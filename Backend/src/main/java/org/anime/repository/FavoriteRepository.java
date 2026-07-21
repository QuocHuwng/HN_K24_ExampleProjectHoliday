package org.anime.repository;

import org.anime.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    Optional<Favorite> findByUser_IdAndStory_Id(Long userId, Long storyId);

    List<Favorite> findByUser_Id(Long userId);
}