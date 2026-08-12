package com.example.Manufacturing.demo.controller;

import com.example.Manufacturing.demo.dto.MenuSelectionRequest;
import com.example.Manufacturing.demo.dto.RoleRequest;
import com.example.Manufacturing.demo.entity.Role;
import com.example.Manufacturing.demo.service.MenuService;
import com.example.Manufacturing.demo.service.RoleService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
public class RoleController {

    private final RoleService roleService;
    private final MenuService menuService;

    public RoleController(RoleService roleService, MenuService menuService) {
        this.roleService = roleService;
        this.menuService = menuService;
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody RoleRequest request) {
        try {
            Role role = roleService.createRole(request.getName());
            return ResponseEntity.ok(role);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping
    public List<Role> getAll() {
        return roleService.getAllRoles();
    }

    // Menu tree for this role, with its currently granted menus checked.
    @GetMapping("/{id}/menus")
    public ResponseEntity<?> getMenusForRole(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(menuService.getMenuTreeForRole(id));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Replaces this role's menu permissions with the given set of menu IDs.
    @PutMapping("/{id}/menus")
    public ResponseEntity<?> saveMenusForRole(@PathVariable Long id,
                                               @RequestBody MenuSelectionRequest request) {
        try {
            menuService.saveRoleMenus(id, request.getMenuIds());
            return ResponseEntity.ok("Menu permissions updated for role id=" + id);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
