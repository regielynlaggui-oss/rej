import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface UploadedFile {
  name: string;
  progress: number;
  category: string;
  file: File; // Store the actual File object
}

interface Project {
  title: string;
  authors: string;
  abstract: string;
  category: string;
}

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
  templateUrl: './upload.page.html',
  styleUrls: ['./upload.page.scss'],
})
export class UploadPage {
  project: Project = {
    title: '',
    authors: '',
    abstract: '',
    category: ''
  };

  uploadedFiles: UploadedFile[] = [];

  categories: string[] = [
    'Artificial Intelligence', 
    'Web Development', 
    'Mobile Applications',
    'Data Science', 
    'IoT & Hardware', 
    'System Development'
  ];

  constructor(
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  async onFileSelected(event: any) {
    if (!this.project.category) {
      await this.promptSelectCategory();
      if (!this.project.category) {
        return;
      }
    }

    const files: File[] = Array.from(event.target.files as FileList);
    for (let file of files) {
      this.addFile(file);
    }
  }

  async onDrop(event: DragEvent) {
    event.preventDefault();
    if (!this.project.category) {
      await this.promptSelectCategory();
      return;
    }

    if (event.dataTransfer?.files) {
      const files: File[] = Array.from(event.dataTransfer.files as FileList);
      for (let file of files) {
        this.addFile(file);
      }
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  addFile(file: File) {
    const newFile: UploadedFile = { 
      name: file.name, 
      progress: 0, 
      category: this.project.category,
      file: file
    };
    this.uploadedFiles.push(newFile);

    // Simulate upload progress
    const interval = setInterval(() => {
      if (newFile.progress >= 100) {
        clearInterval(interval);
      } else {
        newFile.progress += 10;
      }
    }, 200);
  }

  removeFile(index: number) {
    this.uploadedFiles.splice(index, 1);
  }

  async saveProject() {
    // Validation
    if (!this.project.category) {
      await this.showAlert('Error', 'Please select a category before saving.');
      return;
    }

    if (!this.project.title.trim()) {
      await this.showAlert('Error', 'Please enter a project title.');
      return;
    }

    if (this.uploadedFiles.length === 0) {
      await this.showAlert('Error', 'Please upload at least one file.');
      return;
    }

    // Check if all files are uploaded (progress = 100)
    const allUploaded = this.uploadedFiles.every(file => file.progress === 100);
    if (!allUploaded) {
      await this.showAlert('Error', 'Please wait for all files to finish uploading.');
      return;
    }

    // Here you would normally send data to your backend
    // For now, we'll store it in localStorage as an example
    try {
      const projectData = {
        id: Date.now().toString(),
        ...this.project,
        files: this.uploadedFiles.map(f => ({
          name: f.name,
          category: f.category
        })),
        uploadDate: new Date().toISOString()
      };

      // Get existing projects or initialize empty array
      const existingProjects = JSON.parse(localStorage.getItem('projects') || '[]');
      existingProjects.push(projectData);
      localStorage.setItem('projects', JSON.stringify(existingProjects));

      console.log('Project saved:', projectData);

      // Show success message
      await this.showAlert('Success', 'Project saved successfully!');

      // Redirect to the category page
      this.router.navigate(['/category1'], {
        queryParams: { category: this.project.category }
      });

    } catch (error) {
      console.error('Error saving project:', error);
      await this.showAlert('Error', 'Failed to save project. Please try again.');
    }
  }

  async shareProject() {
    if (!this.project.category) {
      await this.showAlert('Error', 'Please select a category before sharing.');
      return;
    }

    if (!this.project.title.trim()) {
      await this.showAlert('Error', 'Please enter a project title.');
      return;
    }

    // Implement your share logic here
    console.log('Project shared:', this.project);
    
    // Example: Generate a shareable link
    const shareData = {
      title: this.project.title,
      text: `Check out this project: ${this.project.title}`,
      url: window.location.href
    };

    // Use Web Share API if available
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        await this.showAlert('Success', 'Project shared successfully!');
      } catch (error) {
        console.log('Share cancelled or failed:', error);
      }
    } else {
      // Fallback: copy link to clipboard
      await this.showAlert('Share', `Share link: ${window.location.href}`);
    }
  }

  private async promptSelectCategory() {
    const alert = await this.alertCtrl.create({
      header: 'Select Category',
      message: 'Please choose a category before uploading files.',
      buttons: ['OK']
    });
    await alert.present();
  }

  private async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}