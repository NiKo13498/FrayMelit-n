import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
 providedIn: 'root'
})
export class AuthService {
 private baseUrl = 'http://localhost:8000/api';


 constructor(private http: HttpClient, private router: Router) {}


 register(data: any): Observable<any> {
   return this.http.post(`${this.baseUrl}/register`, data);
 }


 login(data: any): Observable<any> {
   return this.http.post(`${this.baseUrl}/login`, data);
 }


 getUser(): Observable<any> {
   const token = localStorage.getItem('token');
   return this.http.get(`${this.baseUrl}/user-info`, {
     headers: {
       Authorization: `Bearer ${token}`
     }
   });
 }


 logout(): void {
   localStorage.removeItem('token');
   this.router.navigate(['/login']);
 }
}

