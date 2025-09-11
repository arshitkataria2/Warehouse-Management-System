package com.example.SpringBootApps.repository;

import com.example.SpringBootApps.model.User;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserRepository extends MongoRepository<User, String> {
    User findByUsername(String username);
}
