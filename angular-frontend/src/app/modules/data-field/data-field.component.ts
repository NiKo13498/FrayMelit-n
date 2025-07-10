import { Component } from '@angular/core';

@Component({
  selector: 'app-booking',
  templateUrl: './data-field.component.html',
  styleUrls: ['./data-field.component.css']
})
export class DataFieldComponent {
  // Datos del formulario
  formData = {
    nombre: '',
    telefono: '',
    email: ''
  };

  showToast = false;

  reservar() {
    const { nombre, telefono, email } = this.formData;

    if (!nombre || !telefono || !email) {
      alert('Por favor completa todos los campos del formulario');
      return;
    }

    // Aquí puedes añadir llamada a backend, por ejemplo
    console.log('Reserva enviada:', this.formData);

    // Mostrar mensaje emergente
    this.showToast = true;

    // Limpiar formulario
    this.formData = { nombre: '', telefono: '', email: '' };

    // Ocultar toast después de 3 segundos
    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}
