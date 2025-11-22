package com.hitech.dto;

import lombok.Data;

@Data
public class RatingDTO {
    private Long id;
    private Integer stars;
    private String comment;
}

