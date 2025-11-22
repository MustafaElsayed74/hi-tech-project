import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <header class="app-header">
        <div class="container">
          <h1>
            <a routerLink="/" class="company-name-link">هاى تك - خدمات الصيانة والتشطيبات المتكاملة</a>
          </h1>
          <nav>
            <a routerLink="/" routerLinkActive="active">الرئيسية</a>
            <a routerLink="/service-request" routerLinkActive="active">طلب خدمة</a>
            <a routerLink="/my-requests" routerLinkActive="active" *ngIf="isLoggedIn">طلباتي</a>
            <a routerLink="/login" routerLinkActive="active" *ngIf="!isLoggedIn">تسجيل الدخول</a>
            <a routerLink="/dashboard" routerLinkActive="active" *ngIf="isLoggedIn">لوحة التحكم</a>
            <button *ngIf="isLoggedIn" (click)="logout()" class="btn btn-danger">تسجيل الخروج</button>
          </nav>
        </div>
      </header>
      <main>
        <router-outlet></router-outlet>
      </main>
      <footer class="app-footer">
        <div class="container">
          <p>&copy; 2024 هاى تك. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .app-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px 0;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .app-header .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .app-header h1 {
      font-size: 24px;
      margin: 0;
    }

    .app-header h1 .company-name-link {
      color: white;
      text-decoration: none;
      cursor: pointer;
      transition: opacity 0.3s;
    }

    .app-header h1 .company-name-link:hover {
      opacity: 0.8;
    }

    .app-header nav {
      display: flex;
      gap: 20px;
      align-items: center;
    }

    .app-header nav a {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 6px;
      transition: background-color 0.3s;
    }

    .app-header nav a:hover,
    .app-header nav a.active {
      background-color: rgba(255, 255, 255, 0.2);
    }

    main {
      flex: 1;
      padding: 40px 0;
    }

    .app-footer {
      background-color: #333;
      color: white;
      text-align: center;
      padding: 20px 0;
      margin-top: auto;
    }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'hitech-client';
  isLoggedIn = false;
  private authSubscription?: Subscription;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Check initial auth state
    this.isLoggedIn = this.authService.isAuthenticated();
    
    // Subscribe to auth state changes
    this.authSubscription = this.authService.currentUser$.subscribe(
      user => {
        this.isLoggedIn = !!user;
      }
    );
  }

  ngOnDestroy() {
    this.authSubscription?.unsubscribe();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}

