package org.anime.service.impl;

import org.anime.entity.User;
import org.anime.entity.Status;
import org.anime.repository.UserRepository;
import org.anime.service.AdminUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;


@Service
public class AdminUserServiceImpl implements AdminUserService {


    @Autowired
    private UserRepository userRepository;


    @Override
    public List<User> getAllUsers() {

        return userRepository.findAll();

    }


    @Override
    @Transactional
    public void toggleUserStatus(Long userId, String statusStr) {


        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("Không tìm thấy user")
                );


        Status status = Status.valueOf(
                statusStr.toUpperCase()
        );


        user.setStatus(status);

        userRepository.save(user);

    }

}