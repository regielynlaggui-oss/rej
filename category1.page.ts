import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonicModule } from '@ionic/angular';

interface Thesis {
  id: string;
  title: string;
  authors: string[];
  year: number;
  abstract: string;
  image?: string;
  category: string;
  downloadUrl?: string;
  uploadDate?: string;
}

@Component({
  selector: 'app-category1',
  templateUrl: './category1.page.html',
  styleUrls: ['./category1.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class Category1Page implements OnInit {
  category: string = '';
  selectedFilter: string = 'all';
  theses: Thesis[] = [];

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.category = params['category'] || 'All Categories';
      this.loadTheses();
    });
  }

  loadTheses() {
    // Load mock data
    const mockTheses: Thesis[] = [
      {
        id: '1',
        title: 'Machine Learning in Healthcare',
        authors: ['John Smith', 'Jane Doe'],
        year: 2023,
        abstract: 'This thesis explores the applications of machine learning algorithms in healthcare diagnostics, specifically focusing on early disease detection using neural networks.',
        category: 'Artificial Intelligence',
        image: 'assets/sample-thesis-1.png'
      },
      {
        id: '2',
        title: 'Smart City Infrastructure',
        authors: ['Maria Garcia'],
        year: 2023,
        abstract: 'A comprehensive study on implementing IoT devices in urban infrastructure to create more efficient and sustainable cities.',
        category: 'IoT & Hardware',
        image: 'assets/sample-thesis-2.png'
      },
      {
        id: '3',
        title: 'Blockchain in Supply Chain',
        authors: ['Alex Johnson', 'Sam Lee'],
        year: 2022,
        abstract: 'Analysis of blockchain technology implementation in supply chain management to improve transparency and traceability.',
        category: 'System Development',
        image: 'assets/sample-thesis-3.png'
      }
    ];

    // Load uploaded projects from localStorage
    const uploadedProjects = this.loadUploadedProjects();
    
    // Combine mock data with uploaded projects
    const allTheses = [...mockTheses, ...uploadedProjects];

    // Filter by category
    this.theses = allTheses.filter(thesis => 
      this.category === 'All Categories' || thesis.category === this.category
    );

    // Apply any additional filters
    this.applyFilter();
  }

  loadUploadedProjects(): Thesis[] {
    try {
      const projects = JSON.parse(localStorage.getItem('projects') || '[]');
      
      return projects.map((project: any) => ({
        id: project.id || Date.now().toString(),
        title: project.title,
        authors: project.authors ? project.authors.split(',').map((a: string) => a.trim()) : ['Unknown'],
        year: new Date(project.uploadDate).getFullYear(),
        abstract: project.abstract || 'No abstract provided.',
        category: project.category,
        image: 'assets/default-thesis.png', // Default image for uploaded projects
        uploadDate: project.uploadDate
      }));
    } catch (error) {
      console.error('Error loading uploaded projects:', error);
      return [];
    }
  }

  applyFilter() {
    switch (this.selectedFilter) {
      case 'recent':
        this.theses.sort((a, b) => b.year - a.year);
        break;
      case 'popular':
        // Add logic for popular sorting if needed
        break;
      default:
        // Keep default order
        break;
    }
  }

  filterTheses() {
    this.loadTheses();
  }

  viewThesis(thesis: Thesis) {
    console.log('Viewing thesis:', thesis.title);
    // Implement view logic - you might want to navigate to a detail page
    // this.router.navigate(['/thesis-detail', thesis.id]);
  }

  downloadThesis(thesis: Thesis) {
    console.log('Downloading thesis:', thesis.title);
    // Implement download logic
    // If you have actual files, you would download them here
    alert(`Downloading: ${thesis.title}`);
  }
}