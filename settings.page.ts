import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [
    CommonModule, // for *ngFor, *ngIf, [ngClass]
    FormsModule,  // for [(ngModel)]
    IonicModule   // for all <ion-*> components
  ]
})
export class SettingsPage implements OnInit {
  settings = {
    darkMode: false,
    autoSync: false,
    syncInterval: 30,
    archiveView: 'compact',
    accent: '#3498db' // default to homepage accent
  };

  accentColors = ['#3498db', '#e74c3c', '#9b59b6', '#2ecc71', '#f1c40f'];

  constructor(private router: Router) {}

  ngOnInit() {
    // load saved settings if any
    const saved = localStorage.getItem('appSettings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.settings = { ...this.settings, ...parsed };
      } catch (e) {
        // ignore parse errors
      }
    }

    // apply accent and dark mode on startup
    this.applyAccent(this.settings.accent);
    this.updateDarkClass();
  }

  updatePreview() {
    // reserved for live preview logic if needed
  }

  pickAccent(color: string) {
    this.settings.accent = color;
    this.applyAccent(color);
  }

  applyAccent(color: string) {
    if (!color) { return; }
    this.settings.accent = color;
    document.documentElement.style.setProperty('--ion-color-primary', color);
    document.documentElement.style.setProperty('--accent-color', color);
  }

  updateDarkClass() {
    if (this.settings.darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }

  saveSettings() {
    localStorage.setItem('appSettings', JSON.stringify(this.settings));
    this.applyAccent(this.settings.accent);
    this.updateDarkClass();
  }

  resetDefaults() {
    this.settings = {
      darkMode: false,
      autoSync: false,
      syncInterval: 30,
      archiveView: 'compact',
      accent: '#3498db'
    };
    this.applyAccent(this.settings.accent);
    this.updateDarkClass();
    this.saveSettings();
  }

  openManual() {
    this.router.navigate(['/manual']);
  }
}
