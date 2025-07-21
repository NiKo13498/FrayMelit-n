import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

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
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.errorMessage = null;

    if (this.loginForm.valid) {
      this.isLoading = true;

      const { email, password } = this.loginForm.value;

      this.authService.login({ mail: email, password }).subscribe({
        next: (response) => {
          localStorage.setItem('token', response.token); // Guarda el token

          // Obtener información del usuario autenticado
          this.authService.getUser().subscribe({
            next: (user) => {
              const roles = user.roles;

              if (roles.includes('ROLE_ADMIN')) {
                this.router.navigate(['/admin']); // Redirigir a panel admin
              } else if (roles.includes('ROLE_USER')) {
                this.router.navigate(['/user-role']); // Redirigir a panel usuario
              } else {
                this.router.navigate(['/']); // Fallback (guest u otro)
              }

              this.isLoading = false;
            },
            error: () => {
              this.isLoading = false;
              this.errorMessage = 'No se pudo obtener la información del usuario.';
            }
          });
        },
        error: (error) => {
          console.error('Error en el login:', error);
          this.isLoading = false;
          this.errorMessage = error.error.message || 'Email o contraseña incorrectos.';
        }
      });

    } else {
      this.loginForm.markAllAsTouched();
      this.errorMessage = 'Por favor, introduce un email y una contraseña válidos.';
    }
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}

