import { Injectable, inject } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "@environments/environment"
import type { Order, OrderSummary } from "../models/order.model"

@Injectable({
  providedIn: "root",
})
export class OrderService {
  private http = inject(HttpClient)
  private apiUrl = `${environment.apiUrl}/api/orders`

  getOrders(): Observable<OrderSummary[]> {
    return this.http.get<OrderSummary[]>(this.apiUrl)
  }

  getOrderById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${id}`)
  }

  // Backend expects POST /api/orders/create?addressId=...&shippingFee=...
  createOrder(addressId: number, shippingFee: number): Observable<Order> {
    return this.http.post<Order>(`${this.apiUrl}/create`, null, {
      params: {
        addressId: String(addressId),
        shippingFee: String(shippingFee),
      },
    })
  }

  updateOrderStatus(id: number, status: string): Observable<Order> {
    return this.http.patch<Order>(`${this.apiUrl}/${id}/status`, null, { params: { status } })
  }

  cancelOrder(id: number): Observable<void> {
    // No specific cancel endpoint provided; could be implemented when backend supports
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
  }

  // Admin methods
  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}`)
  }

  getOrdersByStatus(status: string): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}`, { params: { status } })
  }
}
