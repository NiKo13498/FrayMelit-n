import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
// import { AuthService } from '../../services/auth.service'; // AuthService

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule, 
  ],
  templateUrl: './login.component.html',
  styleUrls: []
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  isLoading: boolean = false;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    // private authService: AuthService   // Futuro servicio de autenticacion
  ) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]], // Obligatorio y debe tener un formato de email válido
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.errorMessage = null;

    if (this.loginForm.valid) {
      this.isLoading = true;

      // Obtenemos el email y la contraseña
      const { email, password } = this.loginForm.value;

  

      // --- Preparamos futura llamada al servicio de autenticación ---
      // Llamamos a AuthService para enviar las credenciales
      /*
      this.authService.login(email, password).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          console.error('Error en el login:', error);
          this.isLoading = false;
          this.errorMessage = 'Credenciales inválidas (email o contraseña incorrectos).';
        }
      });
      */

      // --- testing ---
      setTimeout(() => {
        this.isLoading = false;
        if (email === 'cliente@prueba.com' && password === 'password') { //credenciales de prueba
          this.errorMessage = 'Correcto!';
        } else {
          this.errorMessage = 'Email o contraseña incorrectos.';
        }
      }, 1500);

    } else {
      this.loginForm.markAllAsTouched();
      this.errorMessage = 'Por favor, introduce un email y una contraseña válidos.';
    }
  }

  // Getter para email
  get email() {
    return this.loginForm.get('email');
  }

  // Getter para password
  get password() {
    return this.loginForm.get('password');
  }
}