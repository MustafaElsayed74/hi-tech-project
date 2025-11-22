# تطبيق هاى تك - Frontend (Angular)

## نظرة عامة
تطبيق Angular للواجهة الأمامية لتطبيق هاى تك للصيانة المنزلية والتشطيبات.

## التقنيات المستخدمة
- Angular 17
- TypeScript
- RxJS
- SCSS

## المكونات الرئيسية

### الصفحات
- **HomeComponent**: الصفحة الرئيسية مع عرض الخدمات
- **ServiceRequestComponent**: نموذج طلب خدمة جديد
- **MyRequestsComponent**: عرض طلبات العميل
- **LoginComponent**: تسجيل الدخول
- **DashboardComponent**: لوحة التحكم (لخدمة العملاء والفنيين)
- **RequestDetailsComponent**: تفاصيل طلب معين

### الخدمات
- **AuthService**: إدارة المصادقة والجلسات
- **ServiceRequestService**: إدارة طلبات الخدمة
- **RatingService**: إدارة التقييمات

## التثبيت والتشغيل

```bash
# تثبيت المكتبات
npm install

# تشغيل التطبيق في وضع التطوير
npm start

# بناء التطبيق للإنتاج
npm run build
```

## البنية

```
src/
├── app/
│   ├── components/          # المكونات
│   │   ├── home/
│   │   ├── service-request/
│   │   ├── my-requests/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   └── request-details/
│   ├── services/            # الخدمات
│   │   ├── auth.service.ts
│   │   ├── service-request.service.ts
│   │   └── rating.service.ts
│   ├── app.component.ts     # المكون الرئيسي
│   └── app.routes.ts        # مسارات التطبيق
├── index.html
├── main.ts
└── styles.scss
```

## الاتصال بالـ Backend

التطبيق يتصل بـ Backend على: `http://localhost:8080`

يمكن تغيير هذا في ملفات الخدمات:
- `services/auth.service.ts`
- `services/service-request.service.ts`
- `services/rating.service.ts`

## الميزات

- ✅ واجهة مستخدم عربية (RTL)
- ✅ نموذج طلب خدمة شامل
- ✅ تتبع الطلبات
- ✅ نظام التقييم
- ✅ لوحات تحكم مختلفة حسب الدور
- ✅ تصميم متجاوب

## التطوير المستقبلي

- [ ] إضافة WebSocket للإشعارات الفورية
- [ ] رفع الملفات (صور/فيديو)
- [ ] تحسين التصميم
- [ ] إضافة المزيد من الميزات

