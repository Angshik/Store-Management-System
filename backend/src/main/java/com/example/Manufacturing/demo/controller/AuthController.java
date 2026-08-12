package com.example.Manufacturing.demo.controller;

import com.example.Manufacturing.demo.dto.AuthResponse;
import com.example.Manufacturing.demo.dto.LoginRequest;
import com.example.Manufacturing.demo.dto.RegisterRequest;
import com.example.Manufacturing.demo.entity.ApplicationUser;
import com.example.Manufacturing.demo.repository.UserRepository;
import com.example.Manufacturing.demo.security.JwtUtil;
import com.example.Manufacturing.demo.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserService userService,
                           UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           JwtUtil jwtUtil) {
        this.userService = userService;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    // Temporary endpoint for THIS testing phase only.
    // This is not the real "Creation of ApplicationUser" API — that comes later
    // once we build the Menu/permission tables and the proper controller for it.
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            ApplicationUser user = userService.registerUser(request);
            return ResponseEntity.ok(
                    "ApplicationUser created: " + user.getLoginName() + " (id=" + user.getId() + ")");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
         ApplicationUser user = userRepository.findByLoginName(request.getLoginName())
                .orElse(null);

        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return ResponseEntity.status(401).body("Invalid login name or password");
        }

        String token = jwtUtil.generateToken(user.getLoginName(), user.getRole().getName());

        return ResponseEntity.ok(new AuthResponse(token, user.getLoginName(), user.getRole().getName()));
    }
}
