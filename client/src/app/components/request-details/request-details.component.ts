import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ServiceRequestService, ServiceRequest } from '../../services/service-request.service';
import { RatingService, Rating } from '../../services/rating.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-request-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="request-details-container">
      <div class="container">
        <h2>تفاصيل الطلب</h2>

        <div *ngIf="isLoading" class="loading">جاري التحميل...</div>

        <div *ngIf="!isLoading && request" class="request-details-card">
          <div class="request-header">
            <h3>رقم التذكرة: {{ request.ticketNumber }}</h3>
            <span class="status-badge" [class]="'status-' + request.status.toLowerCase()">
              {{ getStatusLabel(request.status) }}
            </span>
          </div>

          <div class="request-info">
            <div class="info-section">
              <h4>معلومات العميل</h4>
              <p><strong>الاسم:</strong> {{ request.clientName }}</p>
              <p><strong>رقم الموبايل:</strong> {{ request.clientMobile }}</p>
              <p><strong>العنوان:</strong> {{ request.clientAddress }}</p>
            </div>

            <div class="info-section">
              <h4>معلومات الخدمة</h4>
              <p><strong>الفئة:</strong> {{ request.category }}</p>
              <p><strong>نوع الخدمة:</strong> {{ request.serviceType }}</p>
              <p><strong>الأولوية:</strong> {{ getPriorityLabel(request.priority) }}</p>
              <p><strong>الوقت المفضل:</strong> {{ formatDate(request.preferredVisitTime) }}</p>
            </div>

            <div class="info-section">
              <h4>وصف المشكلة</h4>
              <p>{{ request.problemDescription }}</p>
            </div>

            <div class="info-section" *ngIf="request.assignedTechnicianName">
              <h4>معلومات الفني</h4>
              <p><strong>اسم الفني:</strong> {{ request.assignedTechnicianName }}</p>
              <p *ngIf="request.estimatedArrivalTime">
                <strong>وقت الوصول المتوقع:</strong> {{ formatDate(request.estimatedArrivalTime) }}
              </p>
            </div>

            <div class="info-section" *ngIf="request.completionNotes">
              <h4>ملاحظات الإنجاز</h4>
              <p>{{ request.completionNotes }}</p>
            </div>

            <!-- Rating Section -->
            <div class="info-section" *ngIf="request.status === 'COMPLETED' && !request.rating && isClient()">
              <h4>تقييم الخدمة</h4>
              <div class="rating-form">
                <div class="stars">
                  <span *ngFor="let i of [1,2,3,4,5]" 
                    (click)="selectedStars = i"
                    [class.active]="i <= selectedStars"
                    class="star">⭐</span>
                </div>
                <textarea [(ngModel)]="ratingComment" placeholder="اكتب تعليقك (اختياري)" 
                  class="form-control" rows="3"></textarea>
                <button (click)="submitRating()" class="btn btn-primary">إرسال التقييم</button>
              </div>
            </div>

            <div class="info-section" *ngIf="request.rating">
              <h4>التقييم</h4>
              <div class="rating-display">
                <div class="stars">
                  <span *ngFor="let i of [1,2,3,4,5]" 
                    [class.active]="i <= request.rating!.stars"
                    class="star">⭐</span>
                </div>
                <p *ngIf="request.rating.comment">{{ request.rating.comment }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .request-details-container {
      padding: 40px 0;
    }

    .request-details-card {
      background: white;
      border-radius: 12px;
      padding: 30px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .request-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #eee;
    }

    .info-section {
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 1px solid #f0f0f0;
    }

    .info-section:last-child {
      border-bottom: none;
    }

    .info-section h4 {
      color: #667eea;
      margin-bottom: 15px;
    }

    .info-section p {
      margin: 8px 0;
      color: #666;
      line-height: 1.6;
    }

    .stars {
      display: flex;
      gap: 5px;
      margin-bottom: 15px;
    }

    .star {
      font-size: 24px;
      cursor: pointer;
      opacity: 0.3;
      transition: opacity 0.2s;
    }

    .star.active {
      opacity: 1;
    }

    .rating-form textarea {
      margin-bottom: 15px;
    }
  `]
})
export class RequestDetailsComponent implements OnInit {
  request: ServiceRequest | null = null;
  isLoading = true;
  selectedStars = 0;
  ratingComment = '';
  ticketNumber = '';

  constructor(
    private route: ActivatedRoute,
    private serviceRequestService: ServiceRequestService,
    private ratingService: RatingService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.ticketNumber = this.route.snapshot.paramMap.get('ticketNumber') || '';
    if (this.ticketNumber) {
      this.loadRequest();
    }
  }

  loadRequest() {
    this.serviceRequestService.getRequestByTicketNumber(this.ticketNumber).subscribe({
      next: (request) => {
        this.request = request;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading request:', error);
        this.isLoading = false;
      }
    });
  }

  submitRating() {
    if (this.selectedStars > 0 && this.request) {
      const rating: Rating = {
        stars: this.selectedStars,
        comment: this.ratingComment || undefined
      };

      this.ratingService.createRating(this.request.id, rating).subscribe({
        next: () => {
          this.loadRequest(); // Reload to show the rating
        },
        error: (error) => {
          console.error('Error submitting rating:', error);
        }
      });
    }
  }

  isClient(): boolean {
    const user = this.authService.getCurrentUser();
    return user?.role === 'CLIENT';
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'PENDING': 'قيد الانتظار',
      'REVIEWED': 'تمت المراجعة',
      'TECHNICIAN_ASSIGNED': 'تم تعيين الفني',
      'IN_PROGRESS': 'قيد التنفيذ',
      'COMPLETED': 'تم بنجاح',
      'NEEDS_FOLLOW_UP': 'يحتاج متابعة'
    };
    return labels[status] || status;
  }

  getPriorityLabel(priority: string): string {
    const labels: { [key: string]: string } = {
      'NORMAL': 'عادية',
      'MEDIUM': 'متوسطة',
      'URGENT': 'عاجلة'
    };
    return labels[priority] || priority;
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}

