import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private baseUrl = 'http://localhost:4700/api/article';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  create(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/save`, data, { headers: this.getAuthHeaders() });
  }

  delete(id: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`, { headers: this.getAuthHeaders() });
  }

  update(id: any, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/update/${id}`, data, { headers: this.getAuthHeaders() });
  }

  getOne(id: any): Observable<any> {
    return this.http.get(`${this.baseUrl}/one/${id}`, { headers: this.getAuthHeaders() });
  }

  getAll(): Observable<any> {
    return this.http.get(`${this.baseUrl}/all`, { headers: this.getAuthHeaders() });
  }
}
