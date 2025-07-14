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

 // duplicamos las imágenes para que el carrusel tenga un efecto de bucle infinito
  imagesLoop = [...this.images, ...this.images];

  currentIndex = 0;
  transition = true;

  ngOnInit(): void {
    setInterval(() => {
      this.currentIndex++; // avanzamos al siguiente índice

      if (this.currentIndex === this.images.length) {  // cuando llega al final de la primera tanda de imágenes, termina y se reinicia sin animación 
        setTimeout(() => {
          this.transition = false;   
          this.currentIndex = 0;     
        }, 700); 
      } else {
        this.transition = true;  // habilitamos la animación para los cambios normales
      }
    }, 3000); // cambia de imagen cada 3 segundos
  }

  // calculamos cuánto desplazar el carrusel en X
  get translateX() {
    return `translateX(-${this.currentIndex * 65}%)`;
  }
}



