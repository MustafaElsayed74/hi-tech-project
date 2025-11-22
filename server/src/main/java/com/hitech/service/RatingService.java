package com.hitech.service;

import com.hitech.dto.RatingDTO;
import com.hitech.model.Rating;
import com.hitech.model.ServiceRequest;
import com.hitech.repository.RatingRepository;
import com.hitech.repository.ServiceRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class RatingService {

    @Autowired
    private RatingRepository ratingRepository;

    @Autowired
    private ServiceRequestRepository serviceRequestRepository;

    public RatingDTO createRating(Long serviceRequestId, RatingDTO ratingDTO) {
        ServiceRequest request = serviceRequestRepository.findById(serviceRequestId)
                .orElseThrow(() -> new RuntimeException("Service request not found"));

        Rating rating = new Rating();
        rating.setServiceRequest(request);
        rating.setStars(ratingDTO.getStars());
        rating.setComment(ratingDTO.getComment());

        rating = ratingRepository.save(rating);

        RatingDTO result = new RatingDTO();
        result.setId(rating.getId());
        result.setStars(rating.getStars());
        result.setComment(rating.getComment());

        return result;
    }
}

