package com.hitech.repository;

import com.hitech.model.ServiceRequest;
import com.hitech.model.ServiceRequestStatus;
import com.hitech.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, Long> {
    Optional<ServiceRequest> findByTicketNumber(String ticketNumber);
    List<ServiceRequest> findByClient(User client);
    List<ServiceRequest> findByStatus(ServiceRequestStatus status);
    List<ServiceRequest> findByAssignedTechnician(User technician);
    List<ServiceRequest> findByClientAndStatus(User client, ServiceRequestStatus status);
}

