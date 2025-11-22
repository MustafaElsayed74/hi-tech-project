package com.hitech.model;

public enum ServiceCategory {
    HOME_MAINTENANCE("خدمات الصيانة المنزلية"),
    FOUNDATION_FINISHING("خدمات التأسيس والتشطيب"),
    REAL_ESTATE_MARKETING("خدمات التسويق العقاري");

    private final String arabicName;

    ServiceCategory(String arabicName) {
        this.arabicName = arabicName;
    }

    public String getArabicName() {
        return arabicName;
    }
}

