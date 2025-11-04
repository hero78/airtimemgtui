import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../core/services/auth.service';
import { SerialNumberService, SerialNumber, UsedSerialNumber } from '../../core/services/serial-number.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: User | null;
  serialNumbers: SerialNumber[] = [];
  loading = false;
  error: string | null = null;

  distributorId = 1;
  count = 1000;

  usedSerialNumbers: UsedSerialNumber[] = [];
  usedLoading = false;
  usedError: string | null = null;

  // Pagination state
  page = 1;
  pageSize = 25;
  get totalPages() {
    return Math.ceil(this.usedSerialNumbers.length / this.pageSize);
  }
  get pagedSerialNumbers() {
    const start = (this.page - 1) * this.pageSize;
    return this.usedSerialNumbers.slice(start, start + this.pageSize);
  }

  constructor(private auth: AuthService, private serialService: SerialNumberService) {
    this.user = this.auth.user;
  }

  ngOnInit() {
    this.loadUsedSerialNumbers();
  }

  logout() {
    this.auth.logout();
  }

  generateSerials() {
    this.loading = true;
    this.error = null;
    this.serialService.generateSerialNumbers(this.distributorId, this.count).subscribe({
      next: (serials) => {
        this.serialNumbers = serials;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to generate serial numbers.';
        this.loading = false;
      }
    });
  }

  loadUsedSerialNumbers() {
    this.usedLoading = true;
    this.usedError = null;
    this.serialService.getUsedSerialNumbers(this.distributorId, 'ACTIVE').subscribe({
      next: (serials) => {
        this.usedSerialNumbers = serials;
        this.usedLoading = false;
      },
      error: (err) => {
        this.usedError = 'Failed to load used serial numbers.';
        this.usedLoading = false;
      }
    });
  }
}
