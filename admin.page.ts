import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, IonicModule } from '@ionic/angular';

interface Submission {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  category: string;
  status: 'pending' | 'approved' | 'denied';
  submittedDate: Date;
  files: File[];
  reviewDate?: Date;
  reviewedBy?: string;
  comment?: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminPage implements OnInit {
  // Filters and search
  currentFilter: 'pending' | 'approved' | 'denied' = 'pending';
  searchTerm: string = '';
  
  // Submissions data
  allSubmissions: Submission[] = [];
  filteredSubmissions: Submission[] = [];

  constructor(
    private router: Router,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    // Load mock data - replace with actual API call
    this.loadSubmissions();
  }

  loadSubmissions() {
    // Mock data - replace with actual API call
    this.allSubmissions = [
      {
        id: '1',
        title: 'Machine Learning in Healthcare',
        authors: ['John Smith', 'Jane Doe'],
        abstract: 'A comprehensive study on implementing machine learning algorithms in healthcare diagnostics.',
        category: 'Artificial Intelligence',
        status: 'pending',
        submittedDate: new Date('2025-10-26'),
        files: [
          { name: 'thesis.pdf', size: 2500000 } as File,
          { name: 'data_analysis.xlsx', size: 500000 } as File
        ]
      },
      {
        id: '2',
        title: 'IoT Smart City Implementation',
        authors: ['Maria Garcia'],
        abstract: 'Research on smart city infrastructure using IoT devices.',
        category: 'IoT & Hardware',
        status: 'approved',
        submittedDate: new Date('2025-10-25'),
        reviewDate: new Date('2025-10-26'),
        reviewedBy: 'Admin User',
        files: [
          { name: 'research_paper.pdf', size: 1500000 } as File
        ]
      }
    ];
    this.filterSubmissions();
  }

  filterSubmissions() {
    this.filteredSubmissions = this.allSubmissions.filter(sub => {
      const matchesStatus = sub.status === this.currentFilter;
      const matchesSearch = this.searchTerm ? 
        (sub.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
         sub.authors.some(author => author.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
         sub.category.toLowerCase().includes(this.searchTerm.toLowerCase())) : 
        true;
      return matchesStatus && matchesSearch;
    });
  }

  searchSubmissions() {
    this.filterSubmissions();
  }

  async viewFile(file: File) {
    // Implement file viewing logic
    console.log('Viewing file:', file.name);
    // This would typically open a modal or navigate to a file viewer
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'approved': return 'success';
      case 'denied': return 'danger';
      default: return 'warning';
    }
  }

  async approveSubmission(submission: Submission) {
    const alert = await this.alertController.create({
      header: 'Approve Submission',
      inputs: [
        {
          name: 'comment',
          type: 'textarea',
          placeholder: 'Add a comment (optional)'
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Approve',
          handler: (data) => {
            submission.status = 'approved';
            submission.reviewDate = new Date();
            submission.reviewedBy = 'Admin User'; // Replace with actual logged-in user
            submission.comment = data.comment;
            this.filterSubmissions();
          }
        }
      ]
    });
    await alert.present();
  }

  async denySubmission(submission: Submission) {
  const alert = await this.alertController.create({
    header: 'Deny Submission',
    inputs: [
      {
        name: 'comment',
        type: 'textarea',
        placeholder: 'Add a reason for denial (required)'
      }
    ],
    buttons: [
      {
        text: 'Cancel',
        role: 'cancel'
      },
      {
        text: 'Deny',
        handler: (data) => {
          if (!data.comment?.trim()) {
            // Show error message if comment is empty
            this.showErrorAlert('A reason for denial is required');
            return false;
          }
          submission.status = 'denied';
          submission.reviewDate = new Date();
          submission.reviewedBy = 'Admin User'; // Replace with actual logged-in user
          submission.comment = data.comment;
          this.filterSubmissions();
          return true;
        }
      }
    ]
  });
  await alert.present();
}

// Add this helper method for showing error alerts
async showErrorAlert(message: string) {
  const errorAlert = await this.alertController.create({
    header: 'Error',
    message: message,
    buttons: ['OK']
  });
  await errorAlert.present();
}
  logout() {
    this.router.navigate(['/admin-login']);
  }
}
