import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ServiceRequestService, ServiceRequest } from '../../services/service-request.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-container">
      <div class="container">
        <h2>لوحة التحكم</h2>

        <div *ngIf="currentUser">
          <div class="user-info">
            <p>مرحباً، <strong>{{ currentUser.name }}</strong></p>
            <p>الدور: {{ getRoleLabel(currentUser.role) }}</p>
          </div>

          <!-- Customer Service Dashboard -->
          <div *ngIf="currentUser.role === 'CUSTOMER_SERVICE' || currentUser.role === 'ADMIN'">
            <h3>طلبات قيد الانتظار</h3>
            <div *ngIf="pendingRequests.length === 0" class="empty-state">
              <p>لا توجد طلبات قيد الانتظار</p>
            </div>
            <div *ngIf="pendingRequests.length > 0" class="requests-grid">
              <div class="request-card" *ngFor="let request of pendingRequests">
                <h4>{{ request.clientName }}</h4>
                <p>رقم التذكرة: {{ request.ticketNumber }}</p>
                <p>الخدمة: {{ request.serviceType }}</p>
                <a [routerLink]="['/request-details', request.ticketNumber]" class="btn btn-primary">
                  عرض التفاصيل
                </a>
              </div>
            </div>
          </div>

          <!-- Technician Dashboard -->
          <div *ngIf="currentUser.role === 'TECHNICIAN'">
            <h3>مهامي</h3>
            <div *ngIf="technicianRequests.length === 0" class="empty-state">
              <p>لا توجد مهام حالياً</p>
            </div>
            <div *ngIf="technicianRequests.length > 0" class="requests-grid">
              <div class="request-card" *ngFor="let request of technicianRequests">
                <h4>{{ request.clientName }}</h4>
                <p>رقم التذكرة: {{ request.ticketNumber }}</p>
                <p>الحالة: {{ request.status }}</p>
                <a [routerLink]="['/request-details', request.ticketNumber]" class="btn btn-primary">
                  عرض التفاصيل
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 40px 0;
    }

    .user-info {
      background: white;
      padding: 20px;
      border-radius: 12px;
      margin-bottom: 30px;
    }

    .requests-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }

    .request-card {
      background: white;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;
  pendingRequests: ServiceRequest[] = [];
  technicianRequests: ServiceRequest[] = [];

  constructor(
    private authService: AuthService,
    private serviceRequestService: ServiceRequestService
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    
    if (this.currentUser) {
      if (this.currentUser.role === 'CUSTOMER_SERVICE' || this.currentUser.role === 'ADMIN') {
        this.loadPendingRequests();
      } else if (this.currentUser.role === 'TECHNICIAN') {
        this.loadTechnicianRequests();
      }
    }
  }

  loadPendingRequests() {
    this.serviceRequestService.getPendingRequests().subscribe({
      next: (requests) => {
        this.pendingRequests = requests;
      },
      error: (error) => {
        console.error('Error loading pending requests:', error);
      }
    });
  }

  loadTechnicianRequests() {
    if (this.currentUser?.userId) {
      this.serviceRequestService.getTechnicianRequests(this.currentUser.userId).subscribe({
        next: (requests) => {
          this.technicianRequests = requests;
        },
        error: (error) => {
          console.error('Error loading technician requests:', error);
        }
      });
    }
  }

  getRoleLabel(role: string): string {
    const labels: { [key: string]: string } = {
      'CLIENT': 'عميل',
      'CUSTOMER_SERVICE': 'خدمة العملاء',
      'TECHNICIAN': 'فني',
      'ADMIN': 'مدير'
    };
    return labels[role] || role;
  }
}

