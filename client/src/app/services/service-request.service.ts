import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface CreateServiceRequest {
  clientName: string;
  clientMobile: string;
  clientAddress: string;
  category: string;
  serviceType: string;
  problemDescription: string;
  priority: string;
  preferredVisitTime: string;
}

export interface ServiceRequest {
  id: number;
  ticketNumber: string;
  clientId: number;
  clientName: string;
  clientMobile: string;
  clientAddress: string;
  category: string;
  serviceType: string;
  problemDescription: string;
  priority: string;
  preferredVisitTime: string;
  status: string;
  assignedTechnicianId?: number;
  assignedTechnicianName?: string;
  estimatedArrivalTime?: string;
  completionNotes?: string;
  fileUrls?: string[];
  createdAt: string;
  updatedAt: string;
  rating?: {
    id: number;
    stars: number;
    comment: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ServiceRequestService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    const headers: { [key: string]: string } = {
      'Content-Type': 'application/json'
    };
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return new HttpHeaders(headers);
  }

  createServiceRequest(request: CreateServiceRequest): Observable<ServiceRequest> {
    console.log('Creating service request:', request);
    console.log('API URL:', `${this.apiUrl}/service-requests`);
    
    return this.http.post<ServiceRequest>(
      `${this.apiUrl}/service-requests`,
      request,
      { headers: this.getHeaders() }
    );
  }

  getRequestByTicketNumber(ticketNumber: string): Observable<ServiceRequest> {
    return this.http.get<ServiceRequest>(
      `${this.apiUrl}/service-requests/ticket/${ticketNumber}`,
      { headers: this.getHeaders() }
    );
  }

  getMyRequests(): Observable<ServiceRequest[]> {
    return this.http.get<ServiceRequest[]>(
      `${this.apiUrl}/service-requests/my-requests`,
      { headers: this.getHeaders() }
    );
  }

  getClientRequests(clientId: number): Observable<ServiceRequest[]> {
    return this.http.get<ServiceRequest[]>(
      `${this.apiUrl}/service-requests/client/${clientId}`,
      { headers: this.getHeaders() }
    );
  }

  getClientRequestsByMobile(mobile: string): Observable<ServiceRequest[]> {
    console.log('Fetching requests by mobile:', mobile);
    // This is a public endpoint, no auth required
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.get<ServiceRequest[]>(
      `${this.apiUrl}/service-requests/mobile/${mobile}`,
      { headers }
    );
  }

  getPendingRequests(): Observable<ServiceRequest[]> {
    return this.http.get<ServiceRequest[]>(
      `${this.apiUrl}/service-requests/pending`,
      { headers: this.getHeaders() }
    );
  }

  assignTechnician(requestId: number, technicianId: number): Observable<ServiceRequest> {
    return this.http.put<ServiceRequest>(
      `${this.apiUrl}/service-requests/${requestId}/assign-technician`,
      technicianId,
      { headers: this.getHeaders() }
    );
  }

  updateRequestStatus(requestId: number, status: string, notes?: string): Observable<ServiceRequest> {
    return this.http.put<ServiceRequest>(
      `${this.apiUrl}/service-requests/${requestId}/status`,
      { status, notes },
      { headers: this.getHeaders() }
    );
  }

  getTechnicianRequests(technicianId: number): Observable<ServiceRequest[]> {
    return this.http.get<ServiceRequest[]>(
      `${this.apiUrl}/service-requests/technician/${technicianId}`,
      { headers: this.getHeaders() }
    );
  }
}

