import { Component } from '@angular/core';
import { SerialNumberService, SerialNumber } from '../../core/services/serial-number.service';

@Component({
  selector: 'app-generate-serial',
  templateUrl: './generate-serial.component.html',
  styleUrls: ['./generate-serial.component.css']
})
export class GenerateSerialComponent {
  distributorId = 1;
  count = 1000;
  status = 'ACTIVE';
  serialNumbers: SerialNumber[] = [];
  loading = false;
  error: string | null = null;

  constructor(private serialService: SerialNumberService) {}

  generateSerials() {
    this.loading = true;
    this.error = null;
    this.serialService.generateSerialNumbers(this.distributorId, this.count /*, this.status*/).subscribe({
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
