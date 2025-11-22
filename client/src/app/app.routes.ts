import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'service-request',
    loadComponent: () => import('./components/service-request/service-request.component').then(m => m.ServiceRequestComponent)
  },
  {
    path: 'my-requests',
    loadComponent: () => import('./components/my-requests/my-requests.component').then(m => m.MyRequestsComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./components/auth/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'request-details/:ticketNumber',
    loadComponent: () => import('./components/request-details/request-details.component').then(m => m.RequestDetailsComponent)
  }
];

