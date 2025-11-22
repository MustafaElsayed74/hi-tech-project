import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ServiceRequestService, ServiceRequest } from '../../services/service-request.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-my-requests',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="my-requests-container">
      <div class="container">
        <h2>طلباتي</h2>

        <div *ngIf="isLoading" class="loading">جاري التحميل...</div>

        <div *ngIf="!isLoading && requests.length === 0" class="empty-state">
          <p>لا توجد طلبات حالياً</p>
          <a routerLink="/service-request" class="btn btn-primary">طلب خدمة جديدة</a>
        </div>

        <div *ngIf="!isLoading && requests.length > 0" class="requests-list">
          <div class="request-card" *ngFor="let request of requests">
            <div class="request-header">
              <div>
                <h3>{{ getServiceTypeLabel(request.serviceType) }}</h3>
                <p class="ticket-number">رقم التذكرة: {{ request.ticketNumber }}</p>
              </div>
              <span class="status-badge" [class]="'status-' + request.status.toLowerCase()">
                {{ getStatusLabel(request.status) }}
              </span>
            </div>

            <div class="request-details">
              <p><strong>الحالة:</strong> {{ getStatusLabel(request.status) }}</p>
              <p><strong>الأولوية:</strong> {{ getPriorityLabel(request.priority) }}</p>
              <p><strong>تاريخ الإنشاء:</strong> {{ formatDate(request.createdAt) }}</p>
              <p *ngIf="request.assignedTechnicianName">
                <strong>الفني المكلف:</strong> {{ request.assignedTechnicianName }}
              </p>
              <p *ngIf="request.estimatedArrivalTime">
                <strong>وقت الوصول المتوقع:</strong> {{ formatDate(request.estimatedArrivalTime) }}
              </p>
            </div>

            <div class="request-actions">
              <a [routerLink]="['/request-details', request.ticketNumber]" class="btn btn-primary">
                عرض التفاصيل
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .my-requests-container {
      padding: 40px 0;
    }

    .my-requests-container h2 {
      margin-bottom: 30px;
      color: #333;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      background: white;
      border-radius: 12px;
    }

    .requests-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .request-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .request-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
      padding-bottom: 20px;
      border-bottom: 1px solid #eee;
    }

    .request-header h3 {
      margin: 0 0 8px 0;
      color: #333;
    }

    .ticket-number {
      color: #666;
      font-size: 14px;
    }

    .status-badge {
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 14px;
      font-weight: 500;
    }

    .status-pending {
      background-color: #fff3cd;
      color: #856404;
    }

    .status-reviewed {
      background-color: #d1ecf1;
      color: #0c5460;
    }

    .status-technician_assigned {
      background-color: #cce5ff;
      color: #004085;
    }

    .status-in_progress {
      background-color: #d4edda;
      color: #155724;
    }

    .status-completed {
      background-color: #d4edda;
      color: #155724;
    }

    .request-details {
      margin-bottom: 20px;
    }

    .request-details p {
      margin: 8px 0;
      color: #666;
    }

    .request-actions {
      text-align: left;
    }
  `]
})
export class MyRequestsComponent implements OnInit {
  requests: ServiceRequest[] = [];
  isLoading = true;

  constructor(
    private serviceRequestService: ServiceRequestService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      // Redirect to login page if not authenticated
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadRequests();
  }

  loadRequests() {
    // Only load if authenticated
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }

    console.log('Loading my requests (authenticated user)');
    this.serviceRequestService.getMyRequests().subscribe({
      next: (requests) => {
        console.log('Loaded my requests:', requests);
        this.requests = requests;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading my requests:', error);
        this.isLoading = false;
        
        // If unauthorized, redirect to login
        if (error.status === 401 || error.status === 403) {
          this.router.navigate(['/login']);
        }
      }
    });
  }

  getServiceTypeLabel(serviceType: string): string {
    // This should match the Arabic labels from the backend
    const labels: { [key: string]: string } = {
      'PLUMBING': 'السباكة وتسريب المياه',
      'AC': 'تكييف',
      'WATER_HEATER': 'سخان',
      // Add more mappings as needed
    };
    return labels[serviceType] || serviceType;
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

