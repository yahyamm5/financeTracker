package com.example.financeTracker.DTO;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChartsDTO {
    private Integer chartId;
    private String tname;
    private String description;
    private Double amount;
    private Integer accountId;
}
