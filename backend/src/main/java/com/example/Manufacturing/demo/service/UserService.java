package com.example.Manufacturing.demo.service;

import com.example.Manufacturing.demo.dto.RegisterRequest;
import com.example.Manufacturing.demo.entity.ApplicationUser;
import com.example.Manufacturing.demo.entity.Role;
import com.example.Manufacturing.demo.repository.RoleRepository;
import com.example.Manufacturing.demo.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                        RoleRepository roleRepository,
                        PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public ApplicationUser registerUser(RegisterRequest request) {

        if (userRepository.existsByLoginName(request.getLoginName())) {
            throw new IllegalArgumentException("Login name already exists");
        }
        if (userRepository.existsByEmployeeId(request.getEmployeeId())) {
            throw new IllegalArgumentException("Employee ID already exists");
        }

        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new IllegalArgumentException("Role not found"));

        ApplicationUser user = new ApplicationUser();
        user.setEmployeeId(request.getEmployeeId());
        user.setLoginName(request.getLoginName());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);

        return userRepository.save(user);
    }
}
