import { Injectable, inject } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "@environments/environment"
import type { LoginRequest, SignupRequest, OtpVerifyRequest, JwtResponse, User } from "../models/user.model"
import { map } from "rxjs/operators"

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private http = inject(HttpClient)
  private apiUrl = `${environment.apiUrl}/api/auth`

  signup(request: SignupRequest): Observable<string> {
    return this.http.post<{ status: string; message: string }>(`${this.apiUrl}/signup`, request).pipe(
      map((res) => res.message)
    )
  }

  verifyEmail(request: OtpVerifyRequest): Observable<string> {
    return this.http.post<{ status: string; message: string }>(`${this.apiUrl}/verify-email`, request).pipe(
      map((res) => res.message)
    )
  }

  // Update login method to handle OTP response
  login(request: LoginRequest): Observable<{ status: string; message: string }> {
    return this.http.post<{ status: string; message: string }>(`${this.apiUrl}/login`, request)
  }

  loginVerifyOtp(request: OtpVerifyRequest): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(`${this.apiUrl}/login/verify-otp`, request)
  }

  resendOtp(email: string, type: string): Observable<string> {
    return this.http.post<{ status: string; message: string }>(`${this.apiUrl}/resend-otp`, { email, type }).pipe(
      map((res) => res.message)
    )
  }

  forgotPassword(email: string): Observable<string> {
    return this.http.post<{ status: string; message: string }>(`${this.apiUrl}/forgot-password`, { email }).pipe(
      map((res) => res.message)
    )
  }

  resetPassword(email: string, otp: string, newPassword: string): Observable<string> {
    return this.http
      .post<{ status: string; message: string }>(`${this.apiUrl}/reset-password`, {
        email,
        otp,
        newPassword,
      })
      .pipe(map((res) => res.message))
  }

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/api/users/me`)
  }

  logout(): void {
    localStorage.removeItem("token")
  }

  getToken(): string | null {
    return localStorage.getItem("token")
  }

  setToken(token: string): void {
    localStorage.setItem("token", token)
  }

  isAuthenticated(): boolean {
    const token = this.getToken()
    if (!token) return false

    try {
      const payload = JSON.parse(atob(token.split(".")[1]))
      return payload.exp > Date.now() / 1000
    } catch {
      return false
    }
  }
}
