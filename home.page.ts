import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage {

  constructor(private router: Router) {}

  // ✅ Add this method to fix the error
  signOut() {
    console.log('Signing out...');
    // Redirect to your sign-in page
    this.router.navigate(['/auth/sign-in']);
  }
  navigateToCategory(category: string) {
    // Navigate to category page with the selected category as a parameter
    this.router.navigate(['/category1'], { 
      queryParams: { 
        category: category
      }
    });
  }
categories = [
    'Artificial Intelligence', 'Web Development', 'Mobile Applications',
    'Data Science', 'IoT & Hardware', 'System Development'
  ];

  featuredProjects = [
  {
    title: 'Smart Irrigation System',
    author: 'Juan Dela Cruz',
    image: 'assets/smart_irrig.jpg'
  },
  {
    title: 'Automated Attendance',
    author: 'Maria Santos',
    image: 'assets/automated_attendance.png'
  },
  {
    title: 'Disaster Alert App',
    author: 'Jose Reyes',
    image: 'assets/disaster_alert.png'
  }
];

relatedProjects = [
  {
    title: 'Weather Forecast System',
    author: 'Ana Gomez',
    image: 'assets/weather_forecast.jpg'
  },
  {
    title: 'IoT Home Security',
    author: 'Carlos Mendoza',
    image: 'assets/iot_home_sec.jpg'
  }
];

}




