package com.example.Manufacturing.demo.repository;

import com.example.Manufacturing.demo.entity.Menu;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MenuRepository extends JpaRepository<Menu, Long> {

    List<Menu> findByParentIsNullOrderBySortOrder();

    List<Menu> findByParentIdOrderBySortOrder(Long parentId);

    List<Menu> findAllByOrderBySortOrder();
}