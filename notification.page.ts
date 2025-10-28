// notification.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-notification',
  template: `
  <ion-header [translucent]="true">
    <ion-toolbar>
      <ion-title>Notifications</ion-title>
    </ion-toolbar>
  </ion-header>

  <ion-content [fullscreen]="true" style="padding-left: 65px; padding-right: 16px; padding-top: 16px;">
    <ion-list>
      <ion-item *ngFor="let n of notifications" lines="full">
        <ion-avatar slot="start">
          <img [src]="n.avatar" alt="avatar">
        </ion-avatar>
        <ion-label>
          <h3>{{ n.title }}</h3>
        </ion-label>
        <ion-note slot="end">{{ n.time }}</ion-note>
      </ion-item>
    </ion-list>
  </ion-content>
  `,
  styleUrls: ['./notification.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class NotificationPage {
  notifications = [
    { title: 'New comment on your post', time: '2h ago', avatar: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { title: 'Admin approved your upload', time: '1d ago', avatar: 'https://ionicframework.com/docs/img/demos/avatar.svg' },
    { title: 'New message received', time: '3d ago', avatar: 'https://ionicframework.com/docs/img/demos/avatar.svg' }
  ];
}
