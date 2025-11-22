# تطبيق هاى تك للصيانة المنزلية والتشطيبات المتكاملة

## نظرة عامة
تطبيق شامل لتحويل جميع خدمات شركة هاى تك إلى نظام مميكن بالكامل.

## التقنيات المستخدمة
- **Backend**: Spring Boot 3.2.0 with Java 17
- **Frontend**: Angular (سيتم إنشاؤه)
- **Database**: MySQL
- **Security**: JWT Authentication
- **Real-time**: WebSocket (STOMP)

## الميزات الرئيسية

### 1. خدمات الصيانة المنزلية
- السباكة وتسريب المياه
- مواتير المياه (صيانة / تركيب)
- فلاتر المياه (صيانة / تغيير الشمعات)
- محطات المياه (صيانة / إنشاء وتركيب)
- الكهرباء المنزلية
- الأجهزة الكهربائية المنزلية (مروحة، تكييف، سخان، مكنسة، ثلاجة، مبرد مياة، غسالة، بوتاجاز، تليفزيون، شاشات، أطباق دش، ريسيفر)

### 2. خدمات التأسيس والتشطيب
- التأسيس الجزئي
- التأسيس الكامل
- التشطيب الكامل (تسليم على المفتاح)

### 3. خدمات التسويق العقاري
- طلب شراء شقة/عقار
- طلب بيع شقة/عقار
- شقق معروضة للبيع

## التدفق الرئيسي

1. **العميل يفتح التطبيق** → اختيار فئة الخدمة
2. **نموذج تفاصيل الخدمة** → إدخال جميع المعلومات المطلوبة
3. **نظام التواصل الآلي** → تأكيد تلقائي + رقم تذكرة + إشعار فريق خدمة العملاء
4. **استجابة فريق خدمة العملاء** → مراجعة + تواصل + تعيين فني
5. **تعيين الفني** → استقبال المهمة + تأكيد + تحديث العميل
6. **تنفيذ الخدمة** → تحديث الحالة
7. **الإتمام والتقييم** → إشعار العميل + تقييم + حفظ العملية
8. **تذكيرات الصيانة الدورية** → إشعارات تلقائية

## التثبيت والتشغيل

### المتطلبات
- Java 17+
- Maven 3.6+
- MySQL 8.0+
- Node.js 18+ (للتطبيق Angular)

### إعداد قاعدة البيانات
1. إنشاء قاعدة بيانات MySQL:
```sql
CREATE DATABASE hitech_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. تحديث ملف `application.properties` بمعلومات قاعدة البيانات الخاصة بك

### تشغيل Backend
```bash
cd server
mvn clean install
mvn spring-boot:run
```

الخادم سيعمل على: `http://localhost:8080`

### تشغيل Frontend (سيتم إنشاؤه)
```bash
cd client
npm install
ng serve
```

التطبيق سيعمل على: `http://localhost:4200`

## API Endpoints

### Authentication
- `POST /api/auth/login` - تسجيل الدخول
- `POST /api/auth/register` - تسجيل حساب جديد

### Service Requests
- `POST /api/service-requests` - إنشاء طلب خدمة جديد
- `GET /api/service-requests/ticket/{ticketNumber}` - الحصول على طلب برقم التذكرة
- `GET /api/service-requests/client/{clientId}` - طلبات العميل
- `GET /api/service-requests/pending` - الطلبات المعلقة
- `PUT /api/service-requests/{requestId}/assign-technician` - تعيين فني
- `PUT /api/service-requests/{requestId}/status` - تحديث حالة الطلب
- `GET /api/service-requests/technician/{technicianId}` - طلبات الفني

### Ratings
- `POST /api/ratings/service-request/{serviceRequestId}` - إضافة تقييم

## الأدوار (Roles)
- **CLIENT**: العميل
- **CUSTOMER_SERVICE**: خدمة العملاء
- **TECHNICIAN**: الفني
- **ADMIN**: المدير

## الأمان
- JWT Authentication
- Password Encryption (BCrypt)
- Role-based Access Control
- CORS Configuration

## WebSocket
التطبيق يستخدم WebSocket للإشعارات الفورية:
- `/topic/client/{clientId}` - إشعارات العميل
- `/topic/customer-service/{userId}` - إشعارات خدمة العملاء
- `/topic/technician/{technicianId}` - إشعارات الفني

## الملفات المرفوعة
يتم حفظ الملفات المرفوعة في مجلد `uploads/` (يمكن تكوينه في `application.properties`)

## التطوير المستقبلي
- [ ] تطبيق Angular Frontend
- [ ] رفع الملفات (صور/فيديو)
- [ ] تكامل WhatsApp
- [ ] تقارير وإحصائيات
- [ ] تطبيق موبايل (React Native)

