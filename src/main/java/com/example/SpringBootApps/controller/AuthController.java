package com.example.SpringBootApps.controller;

import com.example.SpringBootApps.model.User;
import com.example.SpringBootApps.repository.UserRepository;
import com.example.SpringBootApps.util.JwtUtil;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
public class AuthController {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository userRepository){
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public String register(@RequestBody User u){
        if(userRepository.findByUsername(u.getUsername()) != null)
            return "User exists";
        u.setPassword(encoder.encode(u.getPassword()));
        userRepository.save(u);
        return "User registered";
    }

    @PostMapping("/login")
    public String login(@RequestBody User u){
        User user = userRepository.findByUsername(u.getUsername());
        if(user != null && encoder.matches(u.getPassword(), user.getPassword())){
            // Use database user object to generate token
            return JwtUtil.generateToken(user.getUsername());
        }
        return "Invalid credentials";
    }
}
