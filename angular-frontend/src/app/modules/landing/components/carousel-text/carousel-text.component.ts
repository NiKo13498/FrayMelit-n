import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-carousel-text',
  standalone: true,
  templateUrl: './carousel-text.component.html',
  styleUrls: ['./carousel-text.component.css']
})

export class CarouselTextComponent implements OnInit {
  phrases = [
    'NUESTRO MENÚ SE INSPIRA EN LA RIQUEZA DE LA COCINA MEDITERRÁNEA, CON UN TOQUE CONTEMPORÁNEO QUE ELEVA CADA INGREDIENTE A SU MÁXIMA EXPRESIÓN.',
    'TE OFRECEMOS UNA SELECCIÓN QUE VARÍA CON LA TEMPORADA, SIEMPRE FIEL A NUESTRO COMPROMISO CON LA CALIDAD Y EL SABOR.',
  ];

  currentPhraseIndex = 0; //frase que está activa ahora, la primera al principio

  ngOnInit(): void {
    setInterval(() => {
      this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length; //aumenta el índice en 1 y cuando llega al final vuelve al principio
    }, 4000); //cambia la frase cada 4seg 
  }
}

