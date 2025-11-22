package com.hitech.model;

public enum UserRole {
    CLIENT("عميل"),
    CUSTOMER_SERVICE("خدمة العملاء"),
    TECHNICIAN("فني"),
    ADMIN("مدير");

    private final String arabicName;

    UserRole(String arabicName) {
        this.arabicName = arabicName;
    }

    public String getArabicName() {
        return arabicName;
    }
}

