package com.example.Manufacturing.demo.repository;

import com.example.Manufacturing.demo.entity.ApplicationUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<ApplicationUser, Long> {

    Optional<ApplicationUser> findByLoginName(String loginName);

    boolean existsByLoginName(String loginName);

    boolean existsByEmployeeId(String employeeId);
}
