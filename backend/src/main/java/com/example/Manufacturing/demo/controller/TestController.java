package com.example.Manufacturing.demo.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {

    // Temporary endpoint, only to prove the JWT filter + SecurityConfig work.
    // Delete once real protected endpoints (Depo Master, Indent Entry, etc.) exist.
    @GetMapping("/protected")
    public String protectedEndpoint(Authentication authentication) {
        return "Hello, " + authentication.getName() + "! Your token is valid.";
    }
}
