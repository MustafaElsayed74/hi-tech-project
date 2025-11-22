package com.hitech.service;

import com.hitech.model.MaintenanceReminder;
import com.hitech.model.ServiceType;
import com.hitech.model.User;
import com.hitech.repository.MaintenanceReminderRepository;
import com.hitech.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class MaintenanceReminderService {

    @Autowired
    private MaintenanceReminderRepository reminderRepository;

    @Autowired
    private UserRepository userRepository;

    // NotificationService will be used when implementing actual notification sending
    // @Autowired
    // private NotificationService notificationService;

    public MaintenanceReminder createReminder(Long clientId, ServiceType serviceType, String description, LocalDateTime reminderDate) {
        User client = userRepository.findById(clientId)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        MaintenanceReminder reminder = new MaintenanceReminder();
        reminder.setClient(client);
        reminder.setServiceType(serviceType);
        reminder.setDescription(description);
        reminder.setReminderDate(reminderDate);
        reminder.setIsSent(false);

        return reminderRepository.save(reminder);
    }

    @Scheduled(cron = "0 0 9 * * ?") // Run daily at 9 AM
    public void sendScheduledReminders() {
        List<MaintenanceReminder> reminders = reminderRepository
                .findByIsSentFalseAndReminderDateBefore(LocalDateTime.now());

        for (MaintenanceReminder reminder : reminders) {
            // Send reminder to customer service team
            // String message = String.format(
            //     "تذكير صيانة دورية للعميل %s: %s - %s",
            //     reminder.getClient().getName(),
            //     reminder.getServiceType().getArabicName(),
            //     reminder.getDescription()
            // );
            
            // This would typically send to customer service team
            // For now, we'll mark as sent
            reminder.setIsSent(true);
            reminder.setSentAt(LocalDateTime.now());
            reminderRepository.save(reminder);
        }
    }
}

