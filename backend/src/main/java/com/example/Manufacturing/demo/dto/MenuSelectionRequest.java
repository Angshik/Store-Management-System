package com.example.Manufacturing.demo.dto;

import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class MenuSelectionRequest {
    private List<Long> menuIds;
}
