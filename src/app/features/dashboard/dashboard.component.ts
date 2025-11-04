import { Component } from '@angular/core';
import { AuthService, User } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  user: User | null;
  constructor(private auth: AuthService) {
    this.user = this.auth.user;
  }
  logout() {
    this.auth.logout();
  }
}

