import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ServiceRequestService, CreateServiceRequest } from '../../services/service-request.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-service-request',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="service-request-container">
      <div class="container">
        <h2>طلب خدمة جديد</h2>

        <div class="card">
          <form [formGroup]="serviceRequestForm" (ngSubmit)="onSubmit()">
            <!-- Service Category Selection -->
            <div class="form-group">
              <label>فئة الخدمة *</label>
              <select formControlName="category" class="form-control" (change)="onCategoryChange()">
                <option value="">اختر فئة الخدمة</option>
                <option value="HOME_MAINTENANCE">خدمات الصيانة المنزلية</option>
                <option value="FOUNDATION_FINISHING">خدمات التأسيس والتشطيب</option>
                <option value="REAL_ESTATE_MARKETING">خدمات التسويق العقاري</option>
              </select>
            </div>

            <!-- Service Type Selection -->
            <div class="form-group" *ngIf="serviceRequestForm.get('category')?.value">
              <label>نوع الخدمة *</label>
              <select formControlName="serviceType" class="form-control">
                <option value="">اختر نوع الخدمة</option>
                <option *ngFor="let type of availableServiceTypes" [value]="type.value">
                  {{ type.label }}
                </option>
              </select>
            </div>

            <!-- Client Information -->
            <div class="form-group">
              <label>اسم العميل *</label>
              <input type="text" formControlName="clientName" class="form-control" placeholder="أدخل اسمك الكامل">
            </div>

            <div class="form-group">
              <label>رقم الموبايل *</label>
              <input type="tel" formControlName="clientMobile" class="form-control" placeholder="01XXXXXXXXX">
            </div>

            <div class="form-group">
              <label>العنوان بالتفصيل *</label>
              <textarea formControlName="clientAddress" class="form-control" rows="3" 
                placeholder="أدخل العنوان بالتفصيل"></textarea>
            </div>

            <!-- Problem Description -->
            <div class="form-group">
              <label>وصف المشكلة *</label>
              <textarea formControlName="problemDescription" class="form-control" rows="5" 
                placeholder="وصف تفصيلي للمشكلة"></textarea>
            </div>

            <!-- Priority -->
            <div class="form-group">
              <label>درجة الأهمية *</label>
              <select formControlName="priority" class="form-control">
                <option value="NORMAL">عادية</option>
                <option value="MEDIUM">متوسطة</option>
                <option value="URGENT">عاجلة</option>
              </select>
            </div>

            <!-- Preferred Visit Time -->
            <div class="form-group">
              <label>الوقت المفضل للزيارة *</label>
              <input type="datetime-local" formControlName="preferredVisitTime" class="form-control">
            </div>

            <!-- File Upload (Placeholder) -->
            <div class="form-group">
              <label>رفع ملفات (صورة / فيديو)</label>
              <input type="file" multiple accept="image/*,video/*" class="form-control" 
                (change)="onFileSelected($event)">
              <small class="text-muted">يمكنك رفع صور أو فيديو للمشكلة</small>
            </div>

            <!-- Submit Button -->
            <div class="form-actions">
              <button type="submit" class="btn btn-primary" 
                [disabled]="serviceRequestForm.invalid || isSubmitting"
                (click)="onButtonClick($event)">
                {{ isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب' }}
              </button>
              <div *ngIf="serviceRequestForm.invalid" class="form-validation-info">
                <small class="text-danger">يرجى ملء جميع الحقول المطلوبة</small>
              </div>
            </div>
          </form>
        </div>

        <!-- Success Message -->
        <div class="alert alert-success" *ngIf="successMessage">
          {{ successMessage }}
          <a [routerLink]="['/request-details', ticketNumber]" class="alert-link">عرض تفاصيل الطلب</a>
        </div>

        <!-- Error Message -->
        <div class="alert alert-danger" *ngIf="errorMessage">
          {{ errorMessage }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .service-request-container {
      padding: 40px 0;
    }

    .service-request-container h2 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
    }

    .form-actions {
      text-align: center;
      margin-top: 30px;
    }

    .text-muted {
      color: #6c757d;
      font-size: 14px;
    }

    .alert-link {
      color: #155724;
      text-decoration: underline;
      margin-right: 10px;
    }

    .form-validation-info {
      margin-top: 10px;
      text-align: center;
    }

    .text-danger {
      color: #dc3545;
    }
  `]
})
export class ServiceRequestComponent implements OnInit {
  serviceRequestForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';
  ticketNumber = '';
  availableServiceTypes: { value: string; label: string }[] = [];

  serviceTypes = {
    HOME_MAINTENANCE: [
      { value: 'PLUMBING', label: 'السباكة وتسريب المياه' },
      { value: 'WATER_MOTOR_MAINTENANCE', label: 'مواتير المياه - صيانة' },
      { value: 'WATER_MOTOR_INSTALLATION', label: 'مواتير المياه - تركيب' },
      { value: 'WATER_FILTER_MAINTENANCE', label: 'فلاتر المياه - صيانة' },
      { value: 'WATER_FILTER_CARTRIDGE', label: 'فلاتر المياه - تغيير الشمعات' },
      { value: 'WATER_STATION_MAINTENANCE', label: 'محطات المياه - صيانة' },
      { value: 'WATER_STATION_INSTALLATION', label: 'محطات المياه - إنشاء وتركيب' },
      { value: 'HOME_ELECTRICITY', label: 'الكهرباء المنزلية' },
      { value: 'FAN', label: 'مروحة' },
      { value: 'AC', label: 'تكييف' },
      { value: 'WATER_HEATER', label: 'سخان' },
      { value: 'VACUUM', label: 'مكنسة' },
      { value: 'REFRIGERATOR', label: 'ثلاجة' },
      { value: 'WATER_DISPENSER', label: 'مبرد مياة (ديسبينسر)' },
      { value: 'WASHING_MACHINE', label: 'غسالة' },
      { value: 'STOVE', label: 'بوتاجاز' },
      { value: 'TV', label: 'تليفزيون' },
      { value: 'SCREENS', label: 'شاشات' },
      { value: 'SATELLITE_DISH', label: 'أطباق دش' },
      { value: 'RECEIVER', label: 'ريسيفر' }
    ],
    FOUNDATION_FINISHING: [
      { value: 'PARTIAL_FOUNDATION', label: 'التأسيس الجزئي' },
      { value: 'FULL_FOUNDATION', label: 'التأسيس الكامل' },
      { value: 'FULL_FINISHING', label: 'التشطيب الكامل (تسليم على المفتاح)' }
    ],
    REAL_ESTATE_MARKETING: [
      { value: 'BUY_PROPERTY', label: 'طلب شراء شقة/عقار' },
      { value: 'SELL_PROPERTY', label: 'طلب بيع شقة/عقار' },
      { value: 'PROPERTIES_FOR_SALE', label: 'شقق معروضة للبيع' }
    ]
  };

  constructor(
    private fb: FormBuilder,
    private serviceRequestService: ServiceRequestService,
    private router: Router,
    private authService: AuthService
  ) {
    this.serviceRequestForm = this.fb.group({
      category: ['', Validators.required],
      serviceType: ['', Validators.required],
      clientName: ['', Validators.required],
      clientMobile: ['', [Validators.required, Validators.pattern(/^01[0-9]{9}$/)]],
      clientAddress: ['', Validators.required],
      problemDescription: ['', Validators.required],
      priority: ['NORMAL', Validators.required],
      preferredVisitTime: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Pre-fill form with logged-in user's information
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.serviceRequestForm.patchValue({
        clientName: currentUser.name || ''
      });
      
      // If user has mobile number, pre-fill it
      // Note: Mobile might not be in the AuthResponse, so we keep it optional
    }

    // Check for category in URL params
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
      this.serviceRequestForm.patchValue({ category });
      this.onCategoryChange();
    }
  }

  onCategoryChange() {
    const category = this.serviceRequestForm.get('category')?.value;
    this.availableServiceTypes = this.serviceTypes[category as keyof typeof this.serviceTypes] || [];
    this.serviceRequestForm.patchValue({ serviceType: '' });
  }

  onFileSelected(event: any) {
    // File upload will be implemented later
    console.log('Files selected:', event.target.files);
  }

  onButtonClick(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    console.log('Button clicked!');
    console.log('Form valid:', this.serviceRequestForm.valid);
    console.log('Form errors:', this.getFormErrors());
    this.onSubmit();
  }

  getFormErrors(): any {
    const errors: any = {};
    Object.keys(this.serviceRequestForm.controls).forEach(key => {
      const control = this.serviceRequestForm.get(key);
      if (control && control.errors) {
        errors[key] = control.errors;
      }
    });
    return errors;
  }

  onSubmit() {
    console.log('=== onSubmit called ===');
    console.log('Form submitted, valid:', this.serviceRequestForm.valid);
    console.log('Form value:', this.serviceRequestForm.value);
    console.log('Form errors:', this.getFormErrors());
    
    if (this.serviceRequestForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.successMessage = '';

      const formValue = this.serviceRequestForm.value;
      const request: CreateServiceRequest = {
        clientName: formValue.clientName,
        clientMobile: formValue.clientMobile,
        clientAddress: formValue.clientAddress,
        category: formValue.category,
        serviceType: formValue.serviceType,
        problemDescription: formValue.problemDescription,
        priority: formValue.priority,
        preferredVisitTime: formValue.preferredVisitTime
      };

      console.log('Sending request to API:', request);

      this.serviceRequestService.createServiceRequest(request).subscribe({
        next: (response) => {
          console.log('API Response:', response);
          this.isSubmitting = false;
          this.ticketNumber = response.ticketNumber;
          this.successMessage = `تم إرسال طلبك بنجاح! رقم التذكرة: ${response.ticketNumber}`;
          
          // Store mobile number in localStorage to fetch requests later
          localStorage.setItem('clientMobile', formValue.clientMobile);
          
          this.serviceRequestForm.reset();
        },
        error: (error) => {
          console.error('API Error:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.message);
          this.isSubmitting = false;
          
          if (error.status === 401 || error.status === 403) {
            this.errorMessage = 'يجب تسجيل الدخول أولاً لإنشاء طلب خدمة.';
          } else if (error.status === 0) {
            this.errorMessage = 'لا يمكن الاتصال بالخادم. تأكد من أن الخادم يعمل.';
          } else {
            this.errorMessage = 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.';
          }
        }
      });
    } else {
      console.log('Form is invalid');
      // Mark all fields as touched to show validation errors
      Object.keys(this.serviceRequestForm.controls).forEach(key => {
        this.serviceRequestForm.get(key)?.markAsTouched();
      });
    }
  }
}

