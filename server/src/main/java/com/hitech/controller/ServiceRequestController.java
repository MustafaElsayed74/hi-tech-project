package com.hitech.controller;

import com.hitech.dto.CreateServiceRequestDTO;
import com.hitech.dto.ServiceRequestDTO;
import com.hitech.model.ServiceRequestStatus;
import com.hitech.model.User;
import com.hitech.repository.UserRepository;
import com.hitech.service.ServiceRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/service-requests")
@CrossOrigin(origins = "http://localhost:4200")
public class ServiceRequestController {

    @Autowired
    private ServiceRequestService serviceRequestService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public ResponseEntity<ServiceRequestDTO> createServiceRequest(@RequestBody CreateServiceRequestDTO dto) {
        // Get the current authenticated user if available
        User authenticatedUser = null;
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof UserDetails) {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            authenticatedUser = userRepository.findByEmail(userDetails.getUsername()).orElse(null);
        }
        
        ServiceRequestDTO created = serviceRequestService.createServiceRequest(dto, authenticatedUser);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/ticket/{ticketNumber}")
    public ResponseEntity<ServiceRequestDTO> getRequestByTicket(@PathVariable String ticketNumber) {
        ServiceRequestDTO request = serviceRequestService.getRequestByTicketNumber(ticketNumber);
        return ResponseEntity.ok(request);
    }

    @GetMapping("/my-requests")
    public ResponseEntity<List<ServiceRequestDTO>> getMyRequests() {
        // Get the current authenticated user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof UserDetails)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User currentUser = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Return only the current user's requests
        List<ServiceRequestDTO> requests = serviceRequestService.getClientRequests(currentUser.getId());
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/client/{clientId}")
    public ResponseEntity<List<ServiceRequestDTO>> getClientRequests(@PathVariable Long clientId) {
        // Get the current authenticated user
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !(authentication.getPrincipal() instanceof UserDetails)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        User currentUser = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Verify that the authenticated user is requesting their own requests
        // Or allow ADMIN/CUSTOMER_SERVICE roles to view any client's requests
        if (!currentUser.getId().equals(clientId) && 
            !currentUser.getRole().name().equals("ADMIN") && 
            !currentUser.getRole().name().equals("CUSTOMER_SERVICE")) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        List<ServiceRequestDTO> requests = serviceRequestService.getClientRequests(clientId);
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/mobile/{mobile}")
    public ResponseEntity<List<ServiceRequestDTO>> getClientRequestsByMobile(@PathVariable String mobile) {
        List<ServiceRequestDTO> requests = serviceRequestService.getClientRequestsByMobile(mobile);
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/pending")
    public ResponseEntity<List<ServiceRequestDTO>> getPendingRequests() {
        List<ServiceRequestDTO> requests = serviceRequestService.getPendingRequests();
        return ResponseEntity.ok(requests);
    }

    @PutMapping("/{requestId}/assign-technician")
    public ResponseEntity<ServiceRequestDTO> assignTechnician(
            @PathVariable Long requestId,
            @RequestBody Long technicianId) {
        ServiceRequestDTO updated = serviceRequestService.assignTechnician(requestId, technicianId);
        return ResponseEntity.ok(updated);
    }

    @PutMapping("/{requestId}/status")
    public ResponseEntity<ServiceRequestDTO> updateStatus(
            @PathVariable Long requestId,
            @RequestBody UpdateStatusRequest request) {
        ServiceRequestDTO updated = serviceRequestService.updateRequestStatus(
                requestId,
                ServiceRequestStatus.valueOf(request.getStatus()),
                request.getNotes()
        );
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/technician/{technicianId}")
    public ResponseEntity<List<ServiceRequestDTO>> getTechnicianRequests(@PathVariable Long technicianId) {
        List<ServiceRequestDTO> requests = serviceRequestService.getTechnicianRequests(technicianId);
        return ResponseEntity.ok(requests);
    }

    static class UpdateStatusRequest {
        private String status;
        private String notes;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }

        public String getNotes() {
            return notes;
        }

        public void setNotes(String notes) {
            this.notes = notes;
        }
    }
}

