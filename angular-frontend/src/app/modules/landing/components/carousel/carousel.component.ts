import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent implements OnInit {
  images = [
    '/assets/img/landing4.jpg',
    '/assets/img/landing5.jpg',
    '/assets/img/landing6.jpg',
    '/assets/img/landing7.jpg'
  ];

  imagesLoop = [...this.images, ...this.images];

  currentIndex = 0;
  transition = true;

  ngOnInit(): void {
    setInterval(() => {
      this.currentIndex++;

      if (this.currentIndex === this.images.length) {
        setTimeout(() => {
          this.transition = false;   
          this.currentIndex = 0;     
        }, 700); 
      } else {
        this.transition = true;  
      }
    }, 3000);
  }

  get translateX() {
    return `translateX(-${this.currentIndex * 65}%)`;
  }
}

