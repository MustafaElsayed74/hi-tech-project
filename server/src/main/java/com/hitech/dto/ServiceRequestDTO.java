package com.hitech.dto;

import com.hitech.model.Priority;
import com.hitech.model.ServiceCategory;
import com.hitech.model.ServiceType;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class ServiceRequestDTO {
    private Long id;
    private String ticketNumber;
    private Long clientId;
    private String clientName;
    private String clientMobile;
    private String clientAddress;
    private ServiceCategory category;
    private ServiceType serviceType;
    private String problemDescription;
    private Priority priority;
    private LocalDateTime preferredVisitTime;
    private String status;
    private Long assignedTechnicianId;
    private String assignedTechnicianName;
    private LocalDateTime estimatedArrivalTime;
    private String completionNotes;
    private List<String> fileUrls;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private RatingDTO rating;
}

