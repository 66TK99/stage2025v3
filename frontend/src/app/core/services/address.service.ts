import { Injectable, inject } from "@angular/core"
import { HttpClient } from "@angular/common/http"
import type { Observable } from "rxjs"
import { environment } from "@environments/environment"
import type { Address, AddressDto } from "@core/models/address.model"

@Injectable({ providedIn: "root" })
export class AddressService {
  private http = inject(HttpClient)
  private apiUrl = `${environment.apiUrl}/api/addresses`

  list(): Observable<Address[]> {
    return this.http.get<Address[]>(this.apiUrl)
  }

  create(address: AddressDto): Observable<Address> {
    return this.http.post<Address>(this.apiUrl, address)
  }

  update(addressId: number, address: AddressDto): Observable<Address> {
    return this.http.put<Address>(`${this.apiUrl}/${addressId}`, address)
  }

  delete(addressId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${addressId}`)
  }
}


