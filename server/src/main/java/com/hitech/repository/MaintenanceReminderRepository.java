package com.hitech.repository;

import com.hitech.model.MaintenanceReminder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface MaintenanceReminderRepository extends JpaRepository<MaintenanceReminder, Long> {
    List<MaintenanceReminder> findByIsSentFalseAndReminderDateBefore(LocalDateTime now);
    List<MaintenanceReminder> findByClientId(Long clientId);
}

