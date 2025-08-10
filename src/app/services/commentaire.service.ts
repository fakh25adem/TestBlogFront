import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class CommentaireService {

  private baseUrl = 'http://localhost:4700/api/commentaire';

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
  getAllByArticle(id: any): Observable<any> {
    return this.http.get(`${this.baseUrl}/all/${id}`, { headers: this.getAuthHeaders() });
  }
}
