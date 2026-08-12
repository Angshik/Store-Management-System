package com.example.Manufacturing.demo.controller;

import com.example.Manufacturing.demo.dto.MenuNodeResponse;
import com.example.Manufacturing.demo.service.MenuService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/menus")
public class MenuController {

    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping
    public List<MenuNodeResponse> getMenuTree() {
        return menuService.getMenuTree();
    }
}
