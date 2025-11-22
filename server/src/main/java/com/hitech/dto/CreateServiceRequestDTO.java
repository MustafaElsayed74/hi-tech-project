package com.hitech.dto;

import com.hitech.model.Priority;
import com.hitech.model.ServiceCategory;
import com.hitech.model.ServiceType;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CreateServiceRequestDTO {
    private String clientName;
    private String clientMobile;
    private String clientAddress;
    private ServiceCategory category;
    private ServiceType serviceType;
    private String problemDescription;
    private Priority priority;
    private LocalDateTime preferredVisitTime;
}

