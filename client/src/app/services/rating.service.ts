import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Rating {
  id?: number;
  stars: number;
  comment?: string;
}

@Injectable({
  providedIn: 'root'
})
export class RatingService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  createRating(serviceRequestId: number, rating: Rating): Observable<Rating> {
    return this.http.post<Rating>(
      `${this.apiUrl}/ratings/service-request/${serviceRequestId}`,
      rating,
      { headers: this.getHeaders() }
    );
  }
}

