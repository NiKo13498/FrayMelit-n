import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarouselComponent } from './components/carousel/carousel.component'; 
import { CarouselTextComponent } from './components/carousel-text/carousel-text.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule,CarouselComponent, CarouselTextComponent],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {}

