import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth.service'; // Ruta ajusta si cambia

interface Reservation {
  date: Date;
  cancelBy?: Date;
}

interface Message {
  from: 'user' | 'admin';
  text: string;
}

@Component({
  selector: 'app-user-role',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-role.component.html',
  styleUrls: []
})
export class UserRoleComponent implements OnInit {
  // Usuario simulado (podrías traerlo de getUser())
  user = {
    name: 'Usuario',
    email: 'usuario@ejemplo.com',
    password: '*********',
  };

  reservationsUpcoming: Reservation[] = [
    { date: new Date(2025, 6, 5, 19, 0),  cancelBy: new Date(2025, 6, 1) },
    { date: new Date(2025, 7, 16, 21, 30), cancelBy: new Date(2025, 7, 11) },
  ];

  reservationsPast: Reservation[] = [
    { date: new Date(2024, 1, 2, 0, 0) },
    { date: new Date(2024, 6, 25, 0, 0) },
  ];

  messages: Message[] = [
    { from: 'user',  text: 'Buenas tardes, quería saber si el menú es apto para celíacos.' },
    { from: 'admin', text: 'Buenas tardes, sí tenemos opciones sin gluten. ¿Te gustaría saber en qué platos?' },
  ];

  newMessage: string = '';
  showUpcoming: boolean = true;
  showPast: boolean = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {}

  toggle(section: 'upcoming' | 'past'): void {
    if (section === 'upcoming') {
      this.showUpcoming = !this.showUpcoming;
    } else {
      this.showPast = !this.showPast;
    }
  }

  sendMessage(): void {
    const text = this.newMessage.trim();
    if (!text) return;
    this.messages.push({ from: 'user', text });
    this.newMessage = '';
  }

  logout(): void {
    this.authService.logout(); // ✅ Elimina el token y redirige al login
  }
}
