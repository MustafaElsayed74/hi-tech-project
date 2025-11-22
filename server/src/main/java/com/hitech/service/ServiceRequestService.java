package com.hitech.service;

import com.hitech.dto.CreateServiceRequestDTO;
import com.hitech.dto.RatingDTO;
import com.hitech.dto.ServiceRequestDTO;
import com.hitech.model.*;
import com.hitech.repository.ServiceRequestRepository;
import com.hitech.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional
public class ServiceRequestService {

    @Autowired
    private ServiceRequestRepository serviceRequestRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public ServiceRequestDTO createServiceRequest(CreateServiceRequestDTO dto, User authenticatedUser) {
        User client;
        
        // If user is authenticated, use their account
        if (authenticatedUser != null) {
            client = authenticatedUser;
            // Update user info if provided in the request
            if (dto.getClientName() != null && !dto.getClientName().isEmpty()) {
                client.setName(dto.getClientName());
            }
            if (dto.getClientMobile() != null && !dto.getClientMobile().isEmpty()) {
                client.setMobile(dto.getClientMobile());
            }
            if (dto.getClientAddress() != null && !dto.getClientAddress().isEmpty()) {
                client.setAddress(dto.getClientAddress());
            }
            client = userRepository.save(client);
        } else {
            // Find or create client by mobile number (for unauthenticated users)
            client = userRepository.findByMobile(dto.getClientMobile())
                    .orElseGet(() -> {
                        User newClient = new User();
                        newClient.setName(dto.getClientName());
                        newClient.setMobile(dto.getClientMobile());
                        newClient.setEmail(dto.getClientMobile() + "@hitech.local");
                        newClient.setPassword(passwordEncoder.encode("TEMP_PASSWORD_" + System.currentTimeMillis()));
                        newClient.setRole(UserRole.CLIENT);
                        newClient.setAddress(dto.getClientAddress());
                        return userRepository.save(newClient);
                    });
        }

        // Create service request
        ServiceRequest request = new ServiceRequest();
        request.setTicketNumber(generateTicketNumber());
        request.setClient(client);
        request.setCategory(dto.getCategory());
        request.setServiceType(dto.getServiceType());
        request.setProblemDescription(dto.getProblemDescription());
        request.setClientAddress(dto.getClientAddress());
        request.setPriority(dto.getPriority());
        request.setPreferredVisitTime(dto.getPreferredVisitTime());
        request.setStatus(ServiceRequestStatus.PENDING);

        request = serviceRequestRepository.save(request);

        // Send automatic confirmation
        notificationService.sendRequestConfirmation(request);

        // Notify customer service team
        notificationService.notifyCustomerServiceTeam(request);

        return convertToDTO(request);
    }

    public ServiceRequestDTO assignTechnician(Long requestId, Long technicianId) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Service request not found"));

        User technician = userRepository.findById(technicianId)
                .orElseThrow(() -> new RuntimeException("Technician not found"));

        request.setAssignedTechnician(technician);
        request.setStatus(ServiceRequestStatus.TECHNICIAN_ASSIGNED);
        request.setEstimatedArrivalTime(request.getPreferredVisitTime());

        request = serviceRequestRepository.save(request);

        // Notify client
        notificationService.notifyTechnicianAssigned(request);

        // Notify technician
        notificationService.notifyTechnician(request);

        return convertToDTO(request);
    }

    public ServiceRequestDTO updateRequestStatus(Long requestId, ServiceRequestStatus status, String notes) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Service request not found"));

        request.setStatus(status);
        if (notes != null) {
            request.setCompletionNotes(notes);
        }

        request = serviceRequestRepository.save(request);

        if (status == ServiceRequestStatus.COMPLETED) {
            notificationService.notifyServiceCompleted(request);
        }

        return convertToDTO(request);
    }

    public List<ServiceRequestDTO> getClientRequests(Long clientId) {
        User client = userRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        return serviceRequestRepository.findByClient(client)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ServiceRequestDTO> getClientRequestsByMobile(String mobile) {
        User client = userRepository.findByMobile(mobile)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        return serviceRequestRepository.findByClient(client)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ServiceRequestDTO> getPendingRequests() {
        return serviceRequestRepository.findByStatus(ServiceRequestStatus.PENDING)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ServiceRequestDTO> getTechnicianRequests(Long technicianId) {
        User technician = userRepository.findById(technicianId)
                .orElseThrow(() -> new RuntimeException("Technician not found"));

        return serviceRequestRepository.findByAssignedTechnician(technician)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ServiceRequestDTO getRequestByTicketNumber(String ticketNumber) {
        ServiceRequest request = serviceRequestRepository.findByTicketNumber(ticketNumber)
                .orElseThrow(() -> new RuntimeException("Service request not found"));

        return convertToDTO(request);
    }

    private String generateTicketNumber() {
        return "HT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }

    private ServiceRequestDTO convertToDTO(ServiceRequest request) {
        ServiceRequestDTO dto = new ServiceRequestDTO();
        dto.setId(request.getId());
        dto.setTicketNumber(request.getTicketNumber());
        dto.setClientId(request.getClient().getId());
        dto.setClientName(request.getClient().getName());
        dto.setClientMobile(request.getClient().getMobile());
        dto.setClientAddress(request.getClientAddress());
        dto.setCategory(request.getCategory());
        dto.setServiceType(request.getServiceType());
        dto.setProblemDescription(request.getProblemDescription());
        dto.setPriority(request.getPriority());
        dto.setPreferredVisitTime(request.getPreferredVisitTime());
        dto.setStatus(request.getStatus().name());
        dto.setEstimatedArrivalTime(request.getEstimatedArrivalTime());
        dto.setCompletionNotes(request.getCompletionNotes());
        dto.setCreatedAt(request.getCreatedAt());
        dto.setUpdatedAt(request.getUpdatedAt());

        if (request.getAssignedTechnician() != null) {
            dto.setAssignedTechnicianId(request.getAssignedTechnician().getId());
            dto.setAssignedTechnicianName(request.getAssignedTechnician().getName());
        }

        if (request.getFiles() != null) {
            dto.setFileUrls(request.getFiles().stream()
                    .map(ServiceRequestFile::getFilePath)
                    .collect(Collectors.toList()));
        }

        if (request.getRating() != null) {
            RatingDTO ratingDTO = new RatingDTO();
            ratingDTO.setId(request.getRating().getId());
            ratingDTO.setStars(request.getRating().getStars());
            ratingDTO.setComment(request.getRating().getComment());
            dto.setRating(ratingDTO);
        }

        return dto;
    }
}

