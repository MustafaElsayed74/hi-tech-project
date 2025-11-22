package com.hitech.service;

import com.hitech.model.ServiceRequest;
import com.hitech.model.User;
import com.hitech.model.UserRole;
import com.hitech.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private UserRepository userRepository;

    public void sendRequestConfirmation(ServiceRequest request) {
        // Send confirmation to client via WebSocket
        String message = String.format(
            "تم استلام طلبك بنجاح! رقم التذكرة: %s",
            request.getTicketNumber()
        );
        messagingTemplate.convertAndSend("/topic/client/" + request.getClient().getId(), message);
    }

    public void notifyCustomerServiceTeam(ServiceRequest request) {
        // Notify all customer service team members
        List<User> customerServiceTeam = userRepository.findByRole(UserRole.CUSTOMER_SERVICE);
        
        String message = String.format(
            "طلب جديد: %s - رقم التذكرة: %s - العميل: %s",
            request.getServiceType().getArabicName(),
            request.getTicketNumber(),
            request.getClient().getName()
        );

        for (User user : customerServiceTeam) {
            messagingTemplate.convertAndSend("/topic/customer-service/" + user.getId(), message);
        }
    }

    public void notifyTechnicianAssigned(ServiceRequest request) {
        String message = String.format(
            "تم تعيين الفني %s لطلبك. رقم التذكرة: %s. وقت الوصول المتوقع: %s",
            request.getAssignedTechnician().getName(),
            request.getTicketNumber(),
            request.getEstimatedArrivalTime()
        );
        messagingTemplate.convertAndSend("/topic/client/" + request.getClient().getId(), message);
    }

    public void notifyTechnician(ServiceRequest request) {
        String message = String.format(
            "تم تعيينك لطلب جديد. رقم التذكرة: %s - العميل: %s - العنوان: %s",
            request.getTicketNumber(),
            request.getClient().getName(),
            request.getClientAddress()
        );
        messagingTemplate.convertAndSend("/topic/technician/" + request.getAssignedTechnician().getId(), message);
    }

    public void notifyServiceCompleted(ServiceRequest request) {
        String message = String.format(
            "تم إنجاز الخدمة بنجاح! رقم التذكرة: %s. يرجى تقييم الخدمة.",
            request.getTicketNumber()
        );
        messagingTemplate.convertAndSend("/topic/client/" + request.getClient().getId(), message);
    }
}

