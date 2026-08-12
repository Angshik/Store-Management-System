package com.example.Manufacturing.demo.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class MenuNodeResponse {
    private Long id;
    private String name;
    private boolean checked;
    private List<MenuNodeResponse> children;
}
