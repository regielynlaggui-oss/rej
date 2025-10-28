import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.page.html',
  styleUrls: ['./landing.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent]
})
export class LandingPage implements OnInit {
  constructor(private router: Router) {}

  ngOnInit() {
    // Small delay so the autoload animation is visible, then navigate to tab1.
    // Adjust delay (ms) if you want a shorter/longer animation.
    setTimeout(() => {
      this.router.navigateByUrl('/access', { replaceUrl: true });
    }, 3000);
  }
}