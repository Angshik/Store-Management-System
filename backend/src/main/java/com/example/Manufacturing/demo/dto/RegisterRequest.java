package com.example.Manufacturing.demo.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequest {

    private String employeeId;
    private String loginName;
    private String password;
    private Long roleId;
}
