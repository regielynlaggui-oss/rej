import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-access',
  templateUrl: './access.page.html',
  styleUrls: ['./access.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon],
})
export class AccessPage {
  constructor(private router: Router) {}

  goToAdmin() {
    this.router.navigate(['/admin-login'], { queryParams: { role: 'admin' } });
  }

  goToUser() {
    this.router.navigate(['/auth'], { queryParams: { role: 'user' } });
  }
}
