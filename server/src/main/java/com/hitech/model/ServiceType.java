package com.hitech.model;

public enum ServiceType {
    // Home Maintenance Services
    PLUMBING("السباكة وتسريب المياه"),
    WATER_MOTOR_MAINTENANCE("مواتير المياه - صيانة"),
    WATER_MOTOR_INSTALLATION("مواتير المياه - تركيب"),
    WATER_FILTER_MAINTENANCE("فلاتر المياه - صيانة"),
    WATER_FILTER_CARTRIDGE("فلاتر المياه - تغيير الشمعات"),
    WATER_STATION_MAINTENANCE("محطات المياه - صيانة"),
    WATER_STATION_INSTALLATION("محطات المياه - إنشاء وتركيب"),
    HOME_ELECTRICITY("الكهرباء المنزلية"),
    
    // Electrical Appliances
    FAN("مروحة"),
    AC("تكييف"),
    WATER_HEATER("سخان"),
    VACUUM("مكنسة"),
    REFRIGERATOR("ثلاجة"),
    WATER_DISPENSER("مبرد مياة (ديسبينسر)"),
    WASHING_MACHINE("غسالة"),
    STOVE("بوتاجاز"),
    TV("تليفزيون"),
    SCREENS("شاشات"),
    SATELLITE_DISH("أطباق دش"),
    RECEIVER("ريسيفر"),
    
    // Foundation and Finishing Services
    PARTIAL_FOUNDATION("التأسيس الجزئي"),
    FULL_FOUNDATION("التأسيس الكامل"),
    FULL_FINISHING("التشطيب الكامل (تسليم على المفتاح)"),
    
    // Real Estate Marketing Services
    BUY_PROPERTY("طلب شراء شقة/عقار"),
    SELL_PROPERTY("طلب بيع شقة/عقار"),
    PROPERTIES_FOR_SALE("شقق معروضة للبيع");

    private final String arabicName;

    ServiceType(String arabicName) {
        this.arabicName = arabicName;
    }

    public String getArabicName() {
        return arabicName;
    }
}

