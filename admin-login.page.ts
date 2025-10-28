import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './admin-login.page.html',
  styleUrls: ['./admin-login.page.scss']
})
export class AdminLoginPage {
  email = '';
  username = '';
  password = '';

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {}

  async loginAdmin() {
    // Here you would typically validate against a backend
    // This is just a simple example - replace with actual authentication
    if (this.username === 'admin' && this.password === 'admin123') {
      // Successful login
      await this.router.navigate(['/admin']);
    } else {
      // Show error alert
      const alert = await this.alertController.create({
        header: 'Login Failed',
        message: 'Invalid username or password',
        buttons: ['OK']
      });
      await alert.present();
    }
  }
}
