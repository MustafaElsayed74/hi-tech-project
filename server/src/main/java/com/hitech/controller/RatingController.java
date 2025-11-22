package com.hitech.controller;

import com.hitech.dto.RatingDTO;
import com.hitech.service.RatingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ratings")
@CrossOrigin(origins = "http://localhost:4200")
public class RatingController {

    @Autowired
    private RatingService ratingService;

    @PostMapping("/service-request/{serviceRequestId}")
    public ResponseEntity<RatingDTO> createRating(
            @PathVariable Long serviceRequestId,
            @RequestBody RatingDTO ratingDTO) {
        RatingDTO created = ratingService.createRating(serviceRequestId, ratingDTO);
        return ResponseEntity.ok(created);
    }
}

