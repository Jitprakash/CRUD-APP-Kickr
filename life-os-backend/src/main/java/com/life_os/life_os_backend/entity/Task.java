package com.life_os.life_os_backend.entity;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
public class Task {


    @NotBlank
    private String title;

    @NotBlank
    private String desc;

    private String id;

    public Task() {
    }
}
