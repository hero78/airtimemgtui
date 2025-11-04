import { Component } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { User } from '../core/services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  user: User | null;
  constructor(private auth: AuthService) {
    this.user = this.auth.user;
  }
  logout() {
    this.auth.logout();
  }
}
