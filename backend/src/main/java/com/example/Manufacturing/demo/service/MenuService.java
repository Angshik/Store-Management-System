package com.example.Manufacturing.demo.service;

import com.example.Manufacturing.demo.dto.MenuNodeResponse;
import com.example.Manufacturing.demo.entity.Menu;
import com.example.Manufacturing.demo.entity.Role;
import com.example.Manufacturing.demo.entity.RoleMenuPermission;
import com.example.Manufacturing.demo.repository.MenuRepository;
import com.example.Manufacturing.demo.repository.RoleMenuPermissionRepository;
import com.example.Manufacturing.demo.repository.RoleRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class MenuService {

    private final MenuRepository menuRepository;
    private final RoleRepository roleRepository;
    private final RoleMenuPermissionRepository roleMenuPermissionRepository;

    public MenuService(MenuRepository menuRepository,
                       RoleRepository roleRepository,
                       RoleMenuPermissionRepository roleMenuPermissionRepository) {
        this.menuRepository = menuRepository;
        this.roleRepository = roleRepository;
        this.roleMenuPermissionRepository = roleMenuPermissionRepository;
    }

    // Full tree, nothing checked - used before any role is selected.
    public List<MenuNodeResponse> getMenuTree() {
        return buildTree(Set.of());
    }

    // Full tree, with this role's currently granted menus marked checked.
    public List<MenuNodeResponse> getMenuTreeForRole(Long roleId) {
        if (!roleRepository.existsById(roleId)) {
            throw new IllegalArgumentException("Role not found");
        }
        Set<Long> checkedMenuIds = roleMenuPermissionRepository.findByRoleId(roleId).stream()
                .map(rmp -> rmp.getMenu().getId())
                .collect(Collectors.toSet());
        return buildTree(checkedMenuIds);
    }

    // Replaces this role's entire permission set with the given menu IDs.
    // Each checkbox (any level) is independent - checking a parent does not
    // automatically check its children, matching the DPL screenshot behaviour.
    @Transactional
    public void saveRoleMenus(Long roleId, List<Long> menuIds) {
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new IllegalArgumentException("Role not found"));

        roleMenuPermissionRepository.deleteByRoleId(roleId);

        for (Long menuId : menuIds) {
            Menu menu = menuRepository.findById(menuId)
                    .orElseThrow(() -> new IllegalArgumentException("Menu not found: " + menuId));
            RoleMenuPermission permission = new RoleMenuPermission();
            permission.setRole(role);
            permission.setMenu(menu);
            roleMenuPermissionRepository.save(permission);
        }
    }

    // Loads every menu row in ONE query, then assembles the tree entirely
    // in memory. Previously this recursed with a separate DB round trip per
    // node (findByParentIdOrderBySortOrder called once per node) - on a tree
    // with 60+ menu items that's 60+ sequential queries, which is what was
    // causing multi-second load times. Now it's a single query regardless
    // of tree size.
    private List<MenuNodeResponse> buildTree(Set<Long> checkedMenuIds) {
        List<Menu> allMenus = menuRepository.findAllByOrderBySortOrder();

        Map<Long, List<Menu>> childrenByParentId = new HashMap<>();
        List<Menu> roots = new ArrayList<>();
        for (Menu menu : allMenus) {
            // getParent() is a lazy proxy here - calling getId() on it does NOT
            // trigger a query, since the foreign key value is already known.
            Long parentId = menu.getParent() != null ? menu.getParent().getId() : null;
            if (parentId == null) {
                roots.add(menu);
            } else {
                childrenByParentId.computeIfAbsent(parentId, k -> new ArrayList<>()).add(menu);
            }
        }

        return buildNodes(roots, childrenByParentId, checkedMenuIds);
    }

    private List<MenuNodeResponse> buildNodes(List<Menu> nodes,
                                              Map<Long, List<Menu>> childrenByParentId,
                                              Set<Long> checkedMenuIds) {
        return nodes.stream()
                .map(menu -> new MenuNodeResponse(
                        menu.getId(),
                        menu.getName(),
                        checkedMenuIds.contains(menu.getId()),
                        buildNodes(
                                childrenByParentId.getOrDefault(menu.getId(), List.of()),
                                childrenByParentId,
                                checkedMenuIds
                        )
                ))
                .collect(Collectors.toList());
    }
}