import { Component } from '@angular/core';
import { AuthService, User } from '../../core/services/auth.service';
import { SerialNumberService, SerialNumber } from '../../core/services/serial-number.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  user: User | null;
  serialNumbers: SerialNumber[] = [];
  loading = false;
  error: string | null = null;

  distributorId = 3;
  count = 60;

  constructor(private auth: AuthService, private serialService: SerialNumberService) {
    this.user = this.auth.user;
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
}
