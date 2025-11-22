import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="home-container">
      <div class="hero-section">
        <div class="container">
          <h1>مرحباً بك في هاى تك</h1>
          <p class="subtitle">خدمات الصيانة المنزلية والتشطيبات المتكاملة</p>
          <a routerLink="/service-request" class="btn btn-primary btn-large">طلب خدمة الآن</a>
        </div>
      </div>

      <div class="services-section">
        <div class="container">
          <h2>خدماتنا</h2>
          <div class="services-grid">
            <div class="service-card" (click)="navigateToServiceRequest('HOME_MAINTENANCE')">
              <div class="service-icon">🔧</div>
              <h3>خدمات الصيانة المنزلية</h3>
              <p>سباكة، كهرباء، أجهزة منزلية، مواتير وفلاتر المياه</p>
            </div>

            <div class="service-card" (click)="navigateToServiceRequest('FOUNDATION_FINISHING')">
              <div class="service-icon">🏗️</div>
              <h3>خدمات التأسيس والتشطيب</h3>
              <p>تأسيس جزئي أو كامل، تشطيب كامل تسليم على المفتاح</p>
            </div>

            <div class="service-card" (click)="navigateToServiceRequest('REAL_ESTATE_MARKETING')">
              <div class="service-icon">🏠</div>
              <h3>خدمات التسويق العقاري</h3>
              <p>شراء وبيع العقارات، شقق معروضة للبيع</p>
            </div>
          </div>
        </div>
      </div>

      <div class="features-section">
        <div class="container">
          <h2>لماذا هاى تك؟</h2>
          <div class="features-grid">
            <div class="feature-item">
              <div class="feature-icon">⚡</div>
              <h4>استجابة سريعة</h4>
              <p>نظام إشعارات فوري وخدمة عملاء على مدار الساعة</p>
            </div>
            <div class="feature-item">
              <div class="feature-icon">👨‍🔧</div>
              <h4>فنيون محترفون</h4>
              <p>فريق من الفنيين المدربين والمحترفين</p>
            </div>
            <div class="feature-item">
              <div class="feature-icon">⭐</div>
              <h4>تقييمات العملاء</h4>
              <p>نظام تقييم شامل لضمان جودة الخدمة</p>
            </div>
            <div class="feature-item">
              <div class="feature-icon">📱</div>
              <h4>تتبع الطلبات</h4>
              <p>تتبع حالة طلبك في الوقت الفعلي</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      min-height: calc(100vh - 200px);
    }

    .hero-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 80px 0;
      text-align: center;
    }

    .hero-section h1 {
      font-size: 48px;
      margin-bottom: 20px;
    }

    .subtitle {
      font-size: 24px;
      margin-bottom: 40px;
      opacity: 0.9;
    }

    .btn-large {
      padding: 16px 40px;
      font-size: 20px;
    }

    .services-section, .features-section {
      padding: 60px 0;
    }

    .services-section h2, .features-section h2 {
      text-align: center;
      font-size: 36px;
      margin-bottom: 50px;
      color: #333;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      margin-top: 40px;
    }

    .service-card {
      background: white;
      border-radius: 16px;
      padding: 40px;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      cursor: pointer;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .service-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
    }

    .service-icon {
      font-size: 64px;
      margin-bottom: 20px;
    }

    .service-card h3 {
      font-size: 24px;
      margin-bottom: 15px;
      color: #333;
    }

    .service-card p {
      color: #666;
      line-height: 1.6;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
      margin-top: 40px;
    }

    .feature-item {
      text-align: center;
      padding: 30px;
    }

    .feature-icon {
      font-size: 48px;
      margin-bottom: 20px;
    }

    .feature-item h4 {
      font-size: 20px;
      margin-bottom: 10px;
      color: #333;
    }

    .feature-item p {
      color: #666;
      line-height: 1.6;
    }
  `]
})
export class HomeComponent {
  navigateToServiceRequest(category: string) {
    // سيتم التنقل إلى صفحة طلب الخدمة مع تحديد الفئة
    window.location.href = `/service-request?category=${category}`;
  }
}

