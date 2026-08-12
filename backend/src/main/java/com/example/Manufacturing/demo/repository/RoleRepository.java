package com.example.Manufacturing.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Manufacturing.demo.entity.Role;
import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByName(String name);
}
