import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

declare var google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <div class="container">
        <div class="login-card">
          <div class="auth-tabs">
            <button class="tab-btn" [class.active]="!isSignupMode" (click)="switchToLogin()">
              تسجيل الدخول
            </button>
            <button class="tab-btn" [class.active]="isSignupMode" (click)="switchToSignup()">
              إنشاء حساب جديد
            </button>
          </div>

          <!-- Login Form -->
          <form *ngIf="!isSignupMode" [formGroup]="loginForm" (ngSubmit)="onLogin()">
            <h2>تسجيل الدخول</h2>
            <div class="form-group">
              <label>البريد الإلكتروني أو رقم الهاتف</label>
              <input type="text" formControlName="email" class="form-control" 
                placeholder="example@email.com">
              <small class="text-danger" *ngIf="loginForm.get('email')?.invalid && loginForm.get('email')?.touched">
                <span *ngIf="loginForm.get('email')?.errors?.['required']">هذا الحقل مطلوب</span>
                <span *ngIf="loginForm.get('email')?.errors?.['emailOrPhone']">يرجى إدخال بريد إلكتروني صحيح أو رقم هاتف (01XXXXXXXXX)</span>
              </small>
            </div>

            <div class="form-group">
              <label>كلمة المرور</label>
              <input type="password" formControlName="password" class="form-control" 
                placeholder="أدخل كلمة المرور">
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary btn-block" 
                [disabled]="loginForm.invalid || isSubmitting">
                <span *ngIf="!isSubmitting">تسجيل الدخول</span>
                <span *ngIf="isSubmitting">جاري تسجيل الدخول...</span>
              </button>
            </div>

            <div class="alert alert-danger" *ngIf="errorMessage">
              {{ errorMessage }}
            </div>

            <div class="divider">
              <span>أو</span>
            </div>

            <div class="google-signin-container">
              <div id="google-signin-button"></div>
            </div>
          </form>

          <!-- Signup Form -->
          <form *ngIf="isSignupMode" [formGroup]="signupForm" (ngSubmit)="onSignup()">
            <h2>إنشاء حساب جديد</h2>
            <div class="form-group">
              <label>الاسم الكامل *</label>
              <input type="text" formControlName="name" class="form-control" 
                placeholder="أدخل الاسم الكامل">
            </div>

            <div class="form-group">
              <label>البريد الإلكتروني *</label>
              <input type="email" formControlName="email" class="form-control" 
                placeholder="example@email.com">
            </div>

            <div class="form-group">
              <label>رقم الهاتف *</label>
              <input type="tel" formControlName="mobile" class="form-control" 
                placeholder="01XXXXXXXXX">
            </div>

            <div class="form-group">
              <label>كلمة المرور *</label>
              <input type="password" formControlName="password" class="form-control" 
                placeholder="أدخل كلمة المرور">
            </div>

            <div class="form-group">
              <label>العنوان</label>
              <input type="text" formControlName="address" class="form-control" 
                placeholder="أدخل العنوان">
            </div>

            <div class="form-group" *ngIf="signupForm.get('role')?.value === 'TECHNICIAN'">
              <label>التخصص</label>
              <input type="text" formControlName="specialization" class="form-control" 
                placeholder="مثال: سباكة وكهرباء">
            </div>

            <div class="form-group">
              <label>نوع الحساب *</label>
              <select formControlName="role" class="form-control">
                <option value="CLIENT">عميل</option>
                <option value="TECHNICIAN">فني</option>
                <option value="CUSTOMER_SERVICE">خدمة العملاء</option>
              </select>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary btn-block" 
                [disabled]="signupForm.invalid || isSubmitting">
                <span *ngIf="!isSubmitting">إنشاء الحساب</span>
                <span *ngIf="isSubmitting">جاري إنشاء الحساب...</span>
              </button>
            </div>

            <div class="alert alert-danger" *ngIf="errorMessage">
              {{ errorMessage }}
            </div>
            <div class="alert alert-success" *ngIf="successMessage">
              {{ successMessage }}
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      padding: 60px 0;
      min-height: calc(100vh - 200px);
      display: flex;
      align-items: center;
    }

    .login-card {
      max-width: 400px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      padding: 40px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .login-card h2 {
      text-align: center;
      margin-bottom: 30px;
      color: #333;
    }

    .btn-block {
      width: 100%;
    }

    .auth-tabs {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
      border-bottom: 2px solid #e0e0e0;
    }

    .tab-btn {
      flex: 1;
      padding: 12px;
      background: none;
      border: none;
      border-bottom: 3px solid transparent;
      cursor: pointer;
      font-size: 16px;
      color: #666;
      transition: all 0.3s;
    }

    .tab-btn:hover {
      color: #667eea;
    }

    .tab-btn.active {
      color: #667eea;
      border-bottom-color: #667eea;
      font-weight: bold;
    }

    .alert {
      margin-top: 15px;
      padding: 12px;
      border-radius: 6px;
    }

    .alert-danger {
      background-color: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }

    .alert-success {
      background-color: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }

    .divider {
      display: flex;
      align-items: center;
      text-align: center;
      margin: 20px 0;
    }

    .divider::before,
    .divider::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid #e0e0e0;
    }

    .divider span {
      padding: 0 15px;
      color: #666;
      font-size: 14px;
    }

    .google-signin-container {
      display: flex;
      justify-content: center;
      margin-top: 20px;
    }

    #google-signin-button {
      display: flex;
      justify-content: center;
    }
  `]
})
export class LoginComponent implements OnInit, AfterViewInit, OnDestroy {
  isSignupMode = false;
  loginForm: FormGroup;
  signupForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  successMessage = '';
  private googleClientId = '607036697558-e334lbn72c3b0bohih6r73lgp1gpc99d.apps.googleusercontent.com';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, this.emailOrPhoneValidator.bind(this)]],
      password: ['', Validators.required]
    });

    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      mobile: ['', [Validators.required, Validators.pattern(/^01[0-9]{9}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      address: [''],
      role: ['CLIENT', Validators.required],
      specialization: ['']
    });

    // Show specialization field only for technicians
    this.signupForm.get('role')?.valueChanges.subscribe(role => {
      const specializationControl = this.signupForm.get('specialization');
      if (role === 'TECHNICIAN') {
        specializationControl?.setValidators([]);
      } else {
        specializationControl?.clearValidators();
        specializationControl?.setValue('');
      }
      specializationControl?.updateValueAndValidity();
    });
  }

  ngOnInit() {
    // Initialize Google Sign-In when component loads
    this.initializeGoogleSignIn();
  }

  ngAfterViewInit() {
    // Wait a bit for the view to render, then initialize Google button
    setTimeout(() => {
      if (!this.isSignupMode) {
        this.renderGoogleButton();
      }
    }, 100);
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  initializeGoogleSignIn() {
    if (typeof google !== 'undefined') {
      google.accounts.id.initialize({
        client_id: this.googleClientId,
        callback: this.handleGoogleSignIn.bind(this)
      });
    }
  }

  renderGoogleButton() {
    const buttonElement = document.getElementById('google-signin-button');
    if (buttonElement && typeof google !== 'undefined') {
      // Clear any existing button
      buttonElement.innerHTML = '';
      google.accounts.id.renderButton(
        buttonElement,
        {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'signin_with',
          locale: 'ar',
          width: 300
        }
      );
    } else if (typeof google === 'undefined') {
      // Wait for Google script to load
      const checkGoogle = setInterval(() => {
        if (typeof google !== 'undefined') {
          this.renderGoogleButton();
          clearInterval(checkGoogle);
        }
      }, 100);
    }
  }

  switchToLogin() {
    this.isSignupMode = false;
    this.errorMessage = '';
    this.successMessage = '';
    // Re-render Google button when switching to login
    setTimeout(() => this.renderGoogleButton(), 50);
  }

  switchToSignup() {
    this.isSignupMode = true;
    this.errorMessage = '';
    this.successMessage = '';
  }

  handleGoogleSignIn(response: any) {
    if (response.credential) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.successMessage = '';

      this.authService.googleLogin(response.credential).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.isSubmitting = false;
          this.errorMessage = 'فشل تسجيل الدخول بحساب Google. يرجى المحاولة مرة أخرى';
          console.error('Google login error:', error);
        }
      });
    }
  }

  onLogin() {
    if (this.loginForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.successMessage = '';

      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.isSubmitting = false;
          this.errorMessage = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
          console.error('Login error:', error);
        }
      });
    }
  }

  onSignup() {
    if (this.signupForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = '';
      this.successMessage = '';

      const signupData = { ...this.signupForm.value };
      // Remove specialization if not a technician
      if (signupData.role !== 'TECHNICIAN') {
        delete signupData.specialization;
      }

      this.authService.register(signupData).subscribe({
        next: () => {
          this.isSubmitting = false;
          this.successMessage = 'تم إنشاء الحساب بنجاح! جاري تسجيل الدخول...';
          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 1500);
        },
        error: (error) => {
          this.isSubmitting = false;
          if (error.error?.message?.includes('Email already exists') || error.status === 400) {
            this.errorMessage = 'البريد الإلكتروني مستخدم بالفعل';
          } else {
            this.errorMessage = 'حدث خطأ أثناء إنشاء الحساب. يرجى المحاولة مرة أخرى';
          }
          console.error('Signup error:', error);
        }
      });
    }
  }

  emailOrPhoneValidator(control: any) {
    if (!control.value) {
      return null;
    }
    
    const value = control.value.trim();
    // Check if it's a valid email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Check if it's a valid Egyptian phone number (01XXXXXXXXX)
    const phonePattern = /^01[0-9]{9}$/;
    
    if (emailPattern.test(value) || phonePattern.test(value)) {
      return null; // Valid
    }
    
    return { emailOrPhone: true }; // Invalid
  }
}

