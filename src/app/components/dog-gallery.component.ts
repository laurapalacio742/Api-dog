import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DogService } from '../services/dog.service';

@Component({
  selector: 'app-root', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dog-gallery.component.html',
  styleUrls: ['./dog-gallery.component.css']
})
export class DogGalleryComponent implements OnInit {
  dogs: string[] = [];

  constructor(private dogService: DogService) {}

  ngOnInit() {
    this.loadDogs();
  }
  loadDogs() {
    this.dogService.getDogs().subscribe({
      next: (res: any) => {
        this.dogs = res.message;
      },
      error: (err: any) => {
        console.error('Error al conectar con la API', err);
      }
    });
  }
} 