package com.hitech;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class HitechServicesApplication {

    public static void main(String[] args) {
        SpringApplication.run(HitechServicesApplication.class, args);
    }
}

