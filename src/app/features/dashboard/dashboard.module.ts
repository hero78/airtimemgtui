import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { GenerateSerialComponent } from './generate-serial.component';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../../core/guards/auth.guard';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';

const routes: Routes = [
  { path: '', redirectTo: 'serial-numbers', pathMatch: 'full' },
  { path: 'serial-numbers', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'generate-serial', component: GenerateSerialComponent, canActivate: [AuthGuard] }
];

@NgModule({
  declarations: [DashboardComponent, GenerateSerialComponent],
  imports: [CommonModule, RouterModule.forChild(routes), FormsModule, SharedModule]
})
export class DashboardModule {}
