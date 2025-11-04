import { NgModule } from '@angular/core';
import { HeaderComponent } from './header.component';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [RouterModule],
  exports: [HeaderComponent],
  declarations: [HeaderComponent],
  providers: []
})
export class SharedModule {}
