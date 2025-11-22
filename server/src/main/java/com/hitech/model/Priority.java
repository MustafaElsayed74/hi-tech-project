package com.hitech.model;

public enum Priority {
    NORMAL("عادية"),
    MEDIUM("متوسطة"),
    URGENT("عاجلة");

    private final String arabicName;

    Priority(String arabicName) {
        this.arabicName = arabicName;
    }

    public String getArabicName() {
        return arabicName;
    }
}

