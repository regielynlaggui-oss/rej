import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class ProfilePage implements OnInit {
  profileImage: string = 'https://ionicframework.com/docs/img/demos/avatar.svg';
  userName: string = 'John Doe';
  userEmail: string = 'johndoe@example.com';

  constructor(
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProfileImage();
  }

  /**
   * Show centered alert with options when Edit Profile is clicked
   */
  async editProfile() {
    const alert = await this.alertCtrl.create({
      header: 'Edit Profile Picture',
      cssClass: 'centered-alert',
      buttons: [
        {
          text: 'Choose from Device',
          handler: () => {
            this.selectImageFromDevice();
          }
        },
        {
          text: 'Remove Picture',
          role: 'destructive',
          handler: () => {
            this.confirmRemoveImage();
          }
        },
        {
          text: 'Cancel',
          role: 'cancel'
        }
      ]
    });

    await alert.present();
  }

  /**
   * Open device file picker to select image
   */
  private selectImageFromDevice() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    
    fileInput.onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        this.processSelectedImage(file);
      }
    };
    
    fileInput.click();
  }

  /**
   * Process and validate selected image
   */
  private async processSelectedImage(file: File) {
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      await this.showAlert('Error', 'Image size should be less than 5MB');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      await this.showAlert('Error', 'Please select a valid image file');
      return;
    }

    // Convert to base64 and save
    const reader = new FileReader();
    reader.onload = async (e: any) => {
      this.profileImage = e.target.result;
      this.saveToStorage(e.target.result);
      await this.showAlert('Success', 'Profile image updated successfully!');
    };
    
    reader.readAsDataURL(file);
  }

  /**
   * Confirm before removing profile image
   */
  private async confirmRemoveImage() {
    const alert = await this.alertCtrl.create({
      header: 'Remove Picture',
      message: 'Are you sure you want to remove your profile picture?',
      cssClass: 'centered-alert',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Remove',
          role: 'destructive',
          handler: () => {
            this.removeProfileImage();
          }
        }
      ]
    });

    await alert.present();
  }

  /**
   * Remove profile image and reset to default
   */
  private removeProfileImage() {
    this.profileImage = 'https://ionicframework.com/docs/img/demos/avatar.svg';
    this.clearStorage();
  }

  /**
   * Open settings page
   */
  openSettings() {
    // Navigate to settings page
    // Change '/settings' to match your actual settings route
    this.router.navigate(['/settings']);
  }

  /**
   * Logout user with confirmation
   */
  async logout() {
    const alert = await this.alertCtrl.create({
      header: 'Logout',
      message: 'Are you sure you want to logout?',
      cssClass: 'centered-alert',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Logout',
          role: 'destructive',
          handler: () => {
            this.performLogout();
          }
        }
      ]
    });

    await alert.present();
  }

  /**
   * Perform logout operations
   */
  private performLogout() {
    // Clear profile image and any stored data
    this.clearStorage();
    
    // Clear any authentication tokens or user data
    sessionStorage.clear();
    localStorage.removeItem('authToken'); // Adjust based on your auth implementation
    
    console.log('User logged out');
    
    // Navigate to sign-in page
    // Change '/signin' to match your actual sign-in route
    this.router.navigate(['/signin'], { replaceUrl: true });
  }

  // Storage Methods
  private saveToStorage(imageData: string) {
    try {
      sessionStorage.setItem('profileImage', imageData);
    } catch (error) {
      console.error('Failed to save image:', error);
    }
  }

  private loadProfileImage() {
    try {
      const savedImage = sessionStorage.getItem('profileImage');
      if (savedImage) {
        this.profileImage = savedImage;
      }
    } catch (error) {
      console.error('Failed to load image:', error);
    }
  }

  private clearStorage() {
    try {
      sessionStorage.removeItem('profileImage');
    } catch (error) {
      console.error('Failed to clear storage:', error);
    }
  }

  // Alert Helper
  private async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      cssClass: 'centered-alert',
      buttons: ['OK']
    });
    await alert.present();
  }
}