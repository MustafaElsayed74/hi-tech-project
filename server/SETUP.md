# دليل الإعداد والتشغيل

## المتطلبات الأساسية

### Backend (Spring Boot)
- Java 17 أو أحدث
- Maven 3.6+
- MySQL 8.0+

### Frontend (Angular)
- Node.js 18+ 
- npm أو yarn

## خطوات الإعداد

### 1. إعداد قاعدة البيانات

```sql
CREATE DATABASE hitech_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. تكوين قاعدة البيانات

قم بتعديل ملف `src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3. تشغيل Backend

```bash
# من المجلد الرئيسي
mvn clean install
mvn spring-boot:run
```

الخادم سيعمل على: `http://localhost:8080`

### 4. تشغيل Frontend

```bash
cd client
npm install
npm start
```

التطبيق سيعمل على: `http://localhost:4200`

## إنشاء حسابات المستخدمين

### إنشاء حساب خدمة العملاء

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "خدمة العملاء",
    "email": "customerservice@hitech.com",
    "password": "password123",
    "mobile": "01000000000",
    "role": "CUSTOMER_SERVICE"
  }'
```

### إنشاء حساب فني

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "أحمد محمد",
    "email": "technician@hitech.com",
    "password": "password123",
    "mobile": "01000000001",
    "role": "TECHNICIAN",
    "specialization": "سباكة وكهرباء"
  }'
```

## استخدام التطبيق

### للعملاء
1. افتح التطبيق على `http://localhost:4200`
2. اختر "طلب خدمة الآن"
3. املأ نموذج طلب الخدمة
4. سيتم إرسال الطلب تلقائياً وستحصل على رقم تذكرة

### لخدمة العملاء
1. سجل الدخول بحساب خدمة العملاء
2. ستظهر لك لوحة التحكم مع جميع الطلبات المعلقة
3. يمكنك تعيين فني لكل طلب

### للفنيين
1. سجل الدخول بحساب الفني
2. ستظهر لك المهام المكلف بها
3. يمكنك تحديث حالة المهمة

## API Endpoints

### Authentication
- `POST /api/auth/login` - تسجيل الدخول
- `POST /api/auth/register` - تسجيل حساب جديد

### Service Requests
- `POST /api/service-requests` - إنشاء طلب جديد
- `GET /api/service-requests/ticket/{ticketNumber}` - الحصول على طلب برقم التذكرة
- `GET /api/service-requests/client/{clientId}` - طلبات العميل
- `GET /api/service-requests/pending` - الطلبات المعلقة
- `PUT /api/service-requests/{requestId}/assign-technician` - تعيين فني
- `PUT /api/service-requests/{requestId}/status` - تحديث حالة الطلب
- `GET /api/service-requests/technician/{technicianId}` - طلبات الفني

### Ratings
- `POST /api/ratings/service-request/{serviceRequestId}` - إضافة تقييم

## WebSocket

التطبيق يستخدم WebSocket للإشعارات الفورية:
- الاتصال: `ws://localhost:8080/ws`
- Topics:
  - `/topic/client/{clientId}` - إشعارات العميل
  - `/topic/customer-service/{userId}` - إشعارات خدمة العملاء
  - `/topic/technician/{technicianId}` - إشعارات الفني

## استكشاف الأخطاء

### مشكلة الاتصال بقاعدة البيانات
- تأكد من تشغيل MySQL
- تحقق من بيانات الاتصال في `application.properties`

### مشكلة CORS
- تأكد من أن Frontend يعمل على `http://localhost:4200`
- تحقق من إعدادات CORS في `SecurityConfig.java`

### مشكلة JWT
- تأكد من وجود `jwt.secret` في `application.properties`
- تحقق من أن الرمز المميز يتم إرساله في header `Authorization`

