import { HttpClient } from "@angular/common/http";
import { Inject, Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";
import {
  BoletinBookingRequest,
  BoletinBookingResult,
  BookingRepository,
} from "src/app/domain/repositories/booking.repository";
import { API_BASE_URL } from "../../http/api-base-url.token";

@Injectable()
export class ApiBookingRepository implements BookingRepository {
  private readonly baseUrl: string;

  constructor(
    private readonly http: HttpClient,
    @Inject(API_BASE_URL) baseUrl: string
  ) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
  }

  createBoletinBooking(data: BoletinBookingRequest): Promise<BoletinBookingResult> {
    return firstValueFrom(
      this.http.post<BoletinBookingResult>(`${this.baseUrl}/api/v1/bookings/boletin`, data)
    );
  }
}
