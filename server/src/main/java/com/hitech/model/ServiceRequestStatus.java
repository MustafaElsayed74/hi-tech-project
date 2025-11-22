package com.hitech.model;

public enum ServiceRequestStatus {
    PENDING("قيد الانتظار"),
    REVIEWED("تمت المراجعة"),
    TECHNICIAN_ASSIGNED("تم تعيين الفني"),
    IN_PROGRESS("قيد التنفيذ"),
    COMPLETED("تم بنجاح"),
    NEEDS_FOLLOW_UP("يحتاج متابعة"),
    CANCELLED("ملغي");

    private final String arabicName;

    ServiceRequestStatus(String arabicName) {
        this.arabicName = arabicName;
    }

    public String getArabicName() {
        return arabicName;
    }
}

