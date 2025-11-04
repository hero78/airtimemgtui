import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../core/services/auth.service';
import { SerialNumberService, SerialNumber, UsedSerialNumber } from '../../core/services/serial-number.service';
import { HttpErrorResponse } from '@angular/common/http';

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

  searchDistributor = '';
  searchDistributorId: number | null = null;
  searchStatus = 'ACTIVE'; // default to ACTIVE
  searchSerial = '';
  statusOptions = ['ACTIVE', 'USED', 'DEACTIVATED'];

  buyLoading: string | null = null;
  buyError: string | null = null;

  get filteredSerialNumbers() {
    return this.usedSerialNumbers.filter(sn => {
      const distributorMatch = this.searchDistributor ? sn.distributorName.toLowerCase().includes(this.searchDistributor.toLowerCase()) : true;
      const statusMatch = this.searchStatus ? sn.status.toLowerCase().includes(this.searchStatus.toLowerCase()) : true;
      const serialMatch = this.searchSerial ? sn.serialNumber.toLowerCase().includes(this.searchSerial.toLowerCase()) : true;
      return distributorMatch && statusMatch && serialMatch;
    });
  }
  get pagedSerialNumbers() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredSerialNumbers.slice(start, start + this.pageSize);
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

  onSearch() {
    this.page = 1;
    this.loadUsedSerialNumbers();
  }

  loadUsedSerialNumbers() {
    this.usedLoading = true;
    this.usedError = null;
    // Use searchDistributorId if set, otherwise fallback to distributorId
    const distributorId = this.searchDistributorId !== null ? this.searchDistributorId : this.distributorId;
    this.serialService.getUsedSerialNumbers(distributorId, this.searchStatus).subscribe({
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

  buySerialNumber(sn: UsedSerialNumber) {
    this.buyLoading = sn.serialNumber;
    this.buyError = null;
    this.serialService.useSerialNumber(sn.distributorId, sn.serialNumber).subscribe({
      next: () => {
        this.buyLoading = null;
        this.loadUsedSerialNumbers();
      },
      error: (err: HttpErrorResponse) => {
        this.buyError = 'Failed to buy serial number.';
        this.buyLoading = null;
      }
    });
  }
}
