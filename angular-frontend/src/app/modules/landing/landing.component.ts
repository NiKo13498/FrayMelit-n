import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselComponent } from './components/carousel/carousel.component'; // ajusta la ruta si es necesario

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule,CarouselComponent],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {}
