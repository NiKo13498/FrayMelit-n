import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent {
  reserva = {
    personas: '2',
    fecha: '',
    hora: ''
  };

  contacto = {
    nombre: '',
    apellidos: '',
    telefono: '',
    email: '',
    mensaje: ''
  };

reservar(personas: string, fecha: string, hora: string) {
  if (!personas || !fecha || !hora) {
    alert('Por favor completa todos los campos de la reserva');
    return;
  }
  console.log('Reserva:', { personas, fecha, hora });
  // Aquí haz lo que necesites, por ejemplo enviar a un backend
}

enviarFormulario(nombre: string, apellidos: string, telefono: string, email: string, mensaje: string) {
  if (!nombre || !apellidos || !telefono || !email || !mensaje) {
    alert('Por favor completa todos los campos del formulario de contacto');
    return;
  }
  console.log('Contacto:', { nombre, apellidos, telefono, email, mensaje });
  // Aquí haz lo que necesites con esos datos
}

}