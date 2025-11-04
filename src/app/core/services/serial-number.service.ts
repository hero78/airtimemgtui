import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SerialNumber {
  id: number;
  serialNumber: string;
  distributor: {
    id: number;
    name: string;
    region: string;
    maxSerialNumbers: number;
  };
  status: string;
  createdAt: string;
}

export interface UsedSerialNumber {
  id: number;
  serialNumber: string;
  distributorId: number;
  distributorName: string;
  distributorRegion: string;
  status: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class SerialNumberService {
  constructor(private http: HttpClient) {}

  generateSerialNumbers(distributorId: number, count: number): Observable<SerialNumber[]> {
    const url = 'http://localhost:8080/api/serial-numbers/generate';
    const body = { distributorId, count };
    // The Authorization header is hardcoded for demo; in production, use a secure method
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Basic dXNlcjpwYXNzd29yZA=='
    });
    return this.http.post<SerialNumber[]>(url, body, { headers, withCredentials: true });
  }

  getUsedSerialNumbers(distributorId: number, status: string = 'ACTIVE'): Observable<UsedSerialNumber[]> {
    const url = `http://localhost:8080/api/serial-numbers?distributorId=${distributorId}&status=${status}`;
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Basic dXNlcjpwYXNzd29yZA=='
    });
    return this.http.get<UsedSerialNumber[]>(url, { headers, withCredentials: true });
  }

  useSerialNumber(distributorId: number, serialNumber: string) {
    const url = 'http://localhost:8080/api/serial-numbers/use';
    const body = { distributorId, serialNumber };
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Basic dXNlcjpwYXNzd29yZA=='
    });
    return this.http.post(url, body, { headers, withCredentials: true });
  }
}
